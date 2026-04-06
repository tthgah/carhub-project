const fs = require('fs');
const Car = require('../models/Car');
const Order = require('../models/Order');
const viewingRequest = require('../models/viewingRequest');
const { uploadToCloudinary } = require('../config/cloudinary');
const logActivity = require('../utils/activityLogger');

const carController = {
    // Người bán đăng xe
    postCar: async (req, res) => {
        try {
            const imageFiles = req.files?.images || [];
            const heroFiles = req.files?.hero_image || [];

            let imageUrls = [];
            for (const file of imageFiles) {
                const url = await uploadToCloudinary(file.path, 'carhub/cars');
                imageUrls.push(url);

                if (fs.existsSync(file.path)) {
                    fs.unlinkSync(file.path);
                }
            }

            let heroImageUrl = '';
            if (heroFiles.length > 0) {
                const heroFile = heroFiles[0];
                heroImageUrl = await uploadToCloudinary(heroFile.path, 'carhub/cars');

                if (fs.existsSync(heroFile.path)) {
                    fs.unlinkSync(heroFile.path);
                }
            }

            const carData = {
                ...req.body,
                images: imageUrls.join(','),
                hero_image: heroImageUrl,
                seller_id: req.user.id
            };

            const newCar = await Car.create(carData);

            await logActivity({
                userId: req.user.id,
                role: req.user.role || 'seller',
                action: 'create_car_post',
                module: 'post',
                targetId: newCar.id,
                targetType: 'car_post',
                description: `Đăng bài xe mới: ${newCar.name || newCar.title || 'Không rõ tên xe'}`,
                req,
                metadata: {
                    brand: newCar.brand || null,
                    model: newCar.model || null,
                    price: newCar.price || null,
                    status: newCar.status || 'pending'
                }
            });

            res.status(201).json({
                message: 'Đăng tin thành công, vui lòng chờ Admin duyệt'
            });
        } catch (error) {
            console.error('postCar error:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Admin lấy danh sách xe chờ duyệt
    getPendingCars: async (req, res) => {
        try {
            const cars = await Car.getPending();
            res.json(cars);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Admin lấy tất cả xe
    getAllCarsForAdmin: async (req, res) => {
        try {
            const cars = await Car.getAllForAdmin();
            res.json(cars);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Admin duyệt xe
    approveCar: async (req, res) => {
        try {
            const { id } = req.params;
            const { status } = req.body;

            const car = await Car.getById(id);

            if (!car) {
                return res.status(404).json({ message: 'Không tìm thấy xe' });
            }

            await Car.updateStatus(id, status);

            await logActivity({
                userId: req.user.id,
                role: req.user.role || 'admin',
                action: 'approve_car_post',
                module: 'post',
                targetId: Number(id),
                targetType: 'car_post',
                description: `Admin cập nhật trạng thái bài đăng xe "${car.name || car.title || 'Không rõ tên xe'}" thành ${status}`,
                req,
                metadata: {
                    seller_id: car.seller_id || null,
                    previous_status: car.status || null,
                    new_status: status
                }
            });

            res.json({
                message: `Đã cập nhật trạng thái xe: ${status}`
            });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Buyer xem danh sách xe đã duyệt
    getInventory: async (req, res) => {
        try {
            const cars = await Car.getAllApproved(req.query);
            res.json(cars);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Buyer xem chi tiết xe
    getCarById: async (req, res) => {
        try {
            const { id } = req.params;
            const car = await Car.getById(id);

            if (!car) {
                return res.status(404).json({ message: 'Không tìm thấy xe' });
            }

            res.json(car);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // ==========================
    // 🔥 SELLER DASHBOARD STATS
    // ==========================
    getSellerStats: async (req, res) => {
        try {
            const sellerId = req.user.id;

            const carStats = await Car.getSellerStats(sellerId);
            const orderStats = await Order.getSellerStats(sellerId);
            const viewingRequestsCount =
                await viewingRequest.countPendingBySellerId(sellerId);

            console.log('sellerId =', sellerId);
            console.log('carStats =', carStats);
            console.log('orderStats =', orderStats);
            console.log('viewingRequestsCount =', viewingRequestsCount);

            res.json({
                activeCars: carStats.activeCars || 0,
                pendingCars: carStats.pendingCars || 0,
                viewingRequests: viewingRequestsCount || 0,
                transactionRequests: orderStats.newOrders || 0,
                totalRevenue: orderStats.totalRevenue || 0,
            });
        } catch (error) {
            console.error('❌ Lỗi getSellerStats:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Seller lấy xe của mình
    getMyCars: async (req, res) => {
        try {
            const cars = await Car.getBySellerId(req.user.id);
            res.json(cars);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Seller lấy chi tiết xe
    getSellerCarById: async (req, res) => {
        try {
            const { id } = req.params;

            const car = await Car.getByIdAndSeller(id, req.user.id);

            if (!car) {
                return res.status(404).json({
                    message: 'Không tìm thấy bài đăng'
                });
            }

            res.json(car);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Seller cập nhật xe
    updateSellerCar: async (req, res) => {
        try {
            const { id } = req.params;

            console.log('req.body =', req.body);
            console.log('req.files =', req.files);

            const oldCar = await Car.getByIdAndSeller(id, req.user.id);

            if (!oldCar) {
                return res.status(404).json({
                    message: 'Không tìm thấy bài đăng để cập nhật'
                });
            }

            let keptImages = [];

            if (req.body.keptImages) {
                try {
                    keptImages = JSON.parse(req.body.keptImages);
                } catch (error) {
                    keptImages = [];
                }
            }

            const imageFiles = req.files?.images || [];
            const heroFiles = req.files?.hero_image || [];

            let newImageUrls = [];
            for (const file of imageFiles) {
                const url = await uploadToCloudinary(file.path, 'carhub/cars');
                newImageUrls.push(url);

                if (fs.existsSync(file.path)) {
                    fs.unlinkSync(file.path);
                }
            }

            let heroImageUrl = oldCar.hero_image || '';

            if (heroFiles.length > 0) {
                const heroFile = heroFiles[0];
                heroImageUrl = await uploadToCloudinary(heroFile.path, 'carhub/cars');

                if (fs.existsSync(heroFile.path)) {
                    fs.unlinkSync(heroFile.path);
                }
            }

            const finalImages = [...keptImages, ...newImageUrls].join(',');

            const carData = {
                ...req.body,
                images: finalImages,
                hero_image: heroImageUrl
            };

            await Car.updateBySeller(id, req.user.id, carData);

            await logActivity({
                userId: req.user.id,
                role: req.user.role || 'seller',
                action: 'update_car_post',
                module: 'post',
                targetId: Number(id),
                targetType: 'car_post',
                description: `Cập nhật bài đăng xe: ${oldCar.name || oldCar.title || 'Không rõ tên xe'}`,
                req,
                metadata: {
                    old_price: oldCar.price || null,
                    new_price: req.body.price || oldCar.price || null,
                    old_status: oldCar.status || null,
                    updated_fields: Object.keys(req.body || {})
                }
            });

            res.json({
                message: 'Cập nhật bài đăng thành công',
                images: finalImages,
                hero_image: heroImageUrl
            });
        } catch (error) {
            console.error('updateSellerCar error:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Seller xoá xe
deleteSellerCar: async (req, res) => {
    try {
        const { id } = req.params;

        const car = await Car.getByIdAndSeller(id, req.user.id);

        if (!car) {
            return res.status(404).json({
                message: 'Không tìm thấy bài đăng để xoá'
            });
        }

        // ❌ KHÔNG dùng destroy nữa
        await Car.deleteBySeller(id, req.user.id);

        // ✅ GIỮ LOG (KHÔNG cần require lại)
        await logActivity({
            userId: req.user.id,
            role: req.user.role || 'seller',
            action: 'delete_car_post',
            module: 'post',
            targetId: Number(id),
            targetType: 'car_post',
            description: `Xoá bài đăng xe: ${car.brand || ''} ${car.model_name || ''}`.trim(),
            req,
            metadata: {
                price: car.price || null,
                status: car.status || null
            }
        });

        res.json({
            message: 'Xoá bài đăng thành công'
        });
    } catch (error) {
        console.error('deleteSellerCar error:', error);
        res.status(500).json({ message: error.message });
    }
},
};

module.exports = carController;