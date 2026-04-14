-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Apr 03, 2026 at 07:58 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12
USE carhub_db;
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `carhub_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `cars`
--

CREATE TABLE `cars` (
  `id` int(11) NOT NULL,
  `brand` varchar(100) NOT NULL,
  `model_name` varchar(100) NOT NULL,
  `year` int(11) NOT NULL,
  `price` bigint(20) DEFAULT NULL,
  `specs` text DEFAULT NULL,
  `description` text DEFAULT NULL,
  `images` text DEFAULT NULL,
  `seller_id` int(11) DEFAULT NULL,
  `status` enum('pending','approved','rejected','sold') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cars`
--

INSERT INTO `cars` (`id`, `brand`, `model_name`, `year`, `price`, `specs`, `description`, `images`, `seller_id`, `status`, `created_at`) VALUES
(1, 'Porsche', 'Taycan Turbo GT', 2020, 3200000000, '', '', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1773469842/carhub_assets/shieadeudnejdf5c52gb.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1773469842/carhub_assets/d12fagegmzubt2vewhp7.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1773469908/carhub_assets/f6dlbslj3qrgs7mtgjjv.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1773469908/carhub_assets/ua3fr5euqvoamxrvtd4h.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1773469908/carhub_assets/ashp14aj5uj4lkgmsjmo.jpg', 1, 'approved', '2026-03-10 07:06:07');

-- --------------------------------------------------------

--
-- Table structure for table `cart`
--

CREATE TABLE `cart` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `car_id` int(11) DEFAULT NULL,
  `added_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `buyer_id` int(11) DEFAULT NULL,
  `car_id` int(11) DEFAULT NULL,
  `total_amount` decimal(15,2) NOT NULL,
  `deposit_amount` decimal(15,2) DEFAULT 0.00,
  `remaining_amount` decimal(15,2) DEFAULT 0.00,
  `full_name` varchar(255) NOT NULL,
  `phone_number` varchar(20) NOT NULL,
  `address` text NOT NULL,
  `order_status` enum('pending','processing','confirmed','shipping','delivered','cancelled') NOT NULL DEFAULT 'pending',
  `paymentMethod` enum('momo','zalopay') NOT NULL,
  `paymentType` varchar(50) DEFAULT 'deposit_10_percent',
  `paymentStatus` enum('unpaid','paid','failed') DEFAULT 'unpaid',
  `transactionId` varchar(255) DEFAULT NULL,
  `paymentDate` datetime DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `buyer_id`, `car_id`, `total_amount`, `deposit_amount`, `remaining_amount`, `full_name`, `phone_number`, `address`, `order_status`, `paymentMethod`, `paymentType`, `paymentStatus`, `transactionId`, `paymentDate`, `created_at`) VALUES
(84, 2, 1, 3200000000.00, 50000000.00, 3150000000.00, 'Kaison', '0123456789', 'Tháp C4 - Chung cư Picity, 9A, Đường Thạnh Xuân 13, Khu phố 55, Phường Thới An, Thuận An, Ho Chi Minh City, 71515, Vietnam', 'pending', 'momo', 'deposit_fixed_50m', 'paid', 'FAKE_TXN_1775154663580_84', '2026-04-03 01:31:03', '2026-04-02 18:31:00'),
(85, 2, 1, 3200000000.00, 50000000.00, 3150000000.00, 'Kaison', '0123456789', 'Tháp C4 - Chung cư Picity, 9A, Đường Thạnh Xuân 13, Khu phố 55, Phường Thới An, Thuận An, Ho Chi Minh City, 71515, Vietnam', 'pending', 'zalopay', 'deposit_fixed_50m', 'paid', 'FAKE_TXN_1775158630103_85', '2026-04-03 02:37:10', '2026-04-02 19:37:06'),
(86, 2, 1, 3200000000.00, 50000000.00, 3150000000.00, 'Kaison', '0123456789', 'Tháp C4 - Chung cư Picity, 9A, Đường Thạnh Xuân 13, Khu phố 55, Phường Thới An, Thuận An, Ho Chi Minh City, 71515, Vietnam', 'confirmed', 'momo', 'deposit_fixed_50m', 'paid', 'FAKE_TXN_1775165879374_86', '2026-04-03 04:37:59', '2026-04-02 21:37:55');

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `car_id` int(11) NOT NULL,
  `price` decimal(15,2) NOT NULL DEFAULT 0.00,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `car_id`, `price`, `created_at`) VALUES
(84, 84, 1, 3200000000.00, '2026-04-02 18:31:00'),
(85, 85, 1, 3200000000.00, '2026-04-02 19:37:06'),
(86, 86, 1, 3200000000.00, '2026-04-02 21:37:55');

-- --------------------------------------------------------

--
-- Table structure for table `revenue_stats`
--

CREATE TABLE `revenue_stats` (
  `id` int(11) NOT NULL,
  `stat_date` date DEFAULT NULL,
  `total_orders` int(11) DEFAULT 0,
  `total_revenue` decimal(15,2) DEFAULT 0.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','seller','buyer') DEFAULT 'buyer',
  `phone` varchar(20) DEFAULT NULL,
  `avatar` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `reset_password_token` varchar(255) DEFAULT NULL,
  `reset_password_expire` bigint(20) DEFAULT NULL,
  `address` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `phone`, `avatar`, `created_at`, `reset_password_token`, `reset_password_expire`, `address`) VALUES
(1, 'Hoang Anh', 'congchuabongbongs23@gmail.com', '$2b$10$N9JWDs.VteZExX9UUT8CVO4QxFik6kNAD/ah8TxH5vuWY0mSm.hL.', 'seller', '0123456789', NULL, '2026-03-07 08:44:55', NULL, NULL, 'Porsche Sài Gòn, Đường D2, Khu phố 6, Phường Tân Thuận, Ho Chi Minh City, 72800, Vietnam'),
(2, 'Kaison', 'kaison@gmail.com', '$2b$10$3HuS2TM2WuSWsdo2MiuUjuMvxz7u8SV27k.YrXzTHDg5EFGTFT/gS', 'buyer', '0123456789', NULL, '2026-03-07 08:46:33', NULL, NULL, 'Tháp C4 - Chung cư Picity, 9A, Đường Thạnh Xuân 13, Khu phố 55, Phường Thới An, Thuận An, Ho Chi Minh City, 71515, Vietnam'),
(3, 'System Admin', 'admin@carhub.com', '$2b$10$wKk0nd25JGFu0Ya/H/rsrukibgUQE/c0XsnTRNg5h7bEmBhGvlBQq', 'admin', NULL, NULL, '2026-03-07 08:57:59', NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `viewingrequests`
--

CREATE TABLE `viewingrequests` (
  `id` int(11) NOT NULL,
  `car_id` int(11) NOT NULL,
  `seller_id` int(11) NOT NULL,
  `buyer_id` int(11) DEFAULT NULL,
  `full_name` varchar(255) NOT NULL,
  `phone_number` varchar(20) NOT NULL,
  `preferred_time` datetime NOT NULL,
  `message` text DEFAULT NULL,
  `status` enum('pending','confirmed','rejected') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `viewingrequests`
--

INSERT INTO `viewingrequests` (`id`, `car_id`, `seller_id`, `buyer_id`, `full_name`, `phone_number`, `preferred_time`, `message`, `status`, `created_at`) VALUES
(1, 1, 1, 2, 'Kaison', '0123456789', '2026-03-25 11:00:00', '', 'confirmed', '2026-03-26 16:36:40'),
(2, 1, 1, 2, 'Kaison', '0123456789', '2026-04-04 10:00:00', '', 'pending', '2026-04-02 20:07:44');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cars`
--
ALTER TABLE `cars`
  ADD PRIMARY KEY (`id`),
  ADD KEY `seller_id` (`seller_id`);

--
-- Indexes for table `cart`
--
ALTER TABLE `cart`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `car_id` (`car_id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `buyer_id` (`buyer_id`),
  ADD KEY `car_id` (`car_id`);

--
-- Indexes for table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_order_items_order` (`order_id`),
  ADD KEY `fk_order_items_car` (`car_id`);

--
-- Indexes for table `revenue_stats`
--
ALTER TABLE `revenue_stats`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `stat_date` (`stat_date`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `viewingrequests`
--
ALTER TABLE `viewingrequests`
  ADD PRIMARY KEY (`id`),
  ADD KEY `car_id` (`car_id`),
  ADD KEY `seller_id` (`seller_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `cars`
--
ALTER TABLE `cars`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `cart`
--
ALTER TABLE `cart`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=87;

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=87;

--
-- AUTO_INCREMENT for table `revenue_stats`
--
ALTER TABLE `revenue_stats`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `viewingrequests`
--
ALTER TABLE `viewingrequests`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `cars`
--
ALTER TABLE `cars`
  ADD CONSTRAINT `cars_ibfk_1` FOREIGN KEY (`seller_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `cart`
--
ALTER TABLE `cart`
  ADD CONSTRAINT `cart_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `cart_ibfk_2` FOREIGN KEY (`car_id`) REFERENCES `cars` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`buyer_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `orders_ibfk_2` FOREIGN KEY (`car_id`) REFERENCES `cars` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `fk_order_items_car` FOREIGN KEY (`car_id`) REFERENCES `cars` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_order_items_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `viewingrequests`
--
ALTER TABLE `viewingrequests`
  ADD CONSTRAINT `viewingrequests_ibfk_1` FOREIGN KEY (`car_id`) REFERENCES `cars` (`id`),
  ADD CONSTRAINT `viewingrequests_ibfk_2` FOREIGN KEY (`seller_id`) REFERENCES `users` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
