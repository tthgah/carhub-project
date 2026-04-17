-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Apr 17, 2026 at 06:37 AM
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
-- Table structure for table `activity_logs`
--

CREATE TABLE `activity_logs` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `role` varchar(50) NOT NULL,
  `action` varchar(100) NOT NULL,
  `module` varchar(100) NOT NULL,
  `target_id` int(11) DEFAULT NULL,
  `target_type` varchar(100) DEFAULT NULL,
  `description` text NOT NULL,
  `status` varchar(50) NOT NULL DEFAULT 'success',
  `ip_address` varchar(100) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `metadata` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`metadata`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `activity_logs`
--

INSERT INTO `activity_logs` (`id`, `user_id`, `role`, `action`, `module`, `target_id`, `target_type`, `description`, `status`, `ip_address`, `user_agent`, `metadata`, `created_at`) VALUES
(1, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-05 09:03:05'),
(2, 1, 'seller', 'new_appointment', 'appointment', NULL, 'appointment', 'Có lịch hẹn xem xe mới cho: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"car_id\":1,\"car_name\":null,\"buyer_id\":2,\"full_name\":\"Kaison\",\"phone_number\":\"0123456789\",\"preferred_time\":\"2026-04-06 14:00\"}', '2026-04-05 09:03:37'),
(3, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-05 09:04:09'),
(4, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-05 15:37:46'),
(5, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-05 15:39:10'),
(6, 3, 'admin', 'approve_car_post', 'post', 3, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành rejected', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":\"pending\",\"new_status\":\"rejected\"}', '2026-04-05 15:49:23'),
(7, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-05 15:49:30'),
(8, 1, 'seller', 'delete_car_post', 'post', 3, 'car_post', 'Xoá bài đăng xe: dewd ưdwdw', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"price\":50000000,\"status\":\"rejected\"}', '2026-04-05 16:31:11'),
(9, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-05 16:38:10'),
(10, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-05 17:12:21'),
(11, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-05 17:57:41'),
(12, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-05 17:58:17'),
(13, 1, 'seller', 'update_car_post', 'post', 1, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":3200000000,\"new_price\":\"3200000000\",\"old_status\":\"approved\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 18:17:14'),
(14, 1, 'seller', 'update_car_post', 'post', 1, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":3200000000,\"new_price\":\"3200000000\",\"old_status\":\"approved\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 18:17:35'),
(15, 1, 'seller', 'update_car_post', 'post', 1, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":3200000000,\"new_price\":\"3200000000\",\"old_status\":\"approved\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 18:17:51'),
(16, 1, 'seller', 'update_car_post', 'post', 1, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":3200000000,\"new_price\":\"3200000000\",\"old_status\":\"approved\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 18:22:33'),
(17, 1, 'seller', 'create_car_post', 'post', NULL, 'car_post', 'Đăng bài xe mới: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"brand\":null,\"model\":null,\"price\":null,\"status\":\"pending\"}', '2026-04-05 18:32:18'),
(18, 1, 'seller', 'update_car_post', 'post', 1, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":3200000000,\"new_price\":\"3200000000\",\"old_status\":\"approved\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 18:36:16'),
(19, 1, 'seller', 'update_car_post', 'post', 1, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":3200000000,\"new_price\":\"3200000000\",\"old_status\":\"approved\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 18:36:22'),
(20, 1, 'seller', 'update_car_post', 'post', 1, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":3200000000,\"new_price\":\"3200000000\",\"old_status\":\"approved\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 18:36:28'),
(21, 1, 'seller', 'update_car_post', 'post', 1, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":3200000000,\"new_price\":\"3200000000\",\"old_status\":\"approved\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 18:36:33'),
(22, 1, 'seller', 'update_car_post', 'post', 1, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":3200000000,\"new_price\":\"3200000000\",\"old_status\":\"approved\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 18:36:38'),
(23, 1, 'seller', 'create_car_post', 'post', NULL, 'car_post', 'Đăng bài xe mới: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"brand\":null,\"model\":null,\"price\":null,\"status\":\"pending\"}', '2026-04-05 18:43:10'),
(24, 1, 'seller', 'update_car_post', 'post', 5, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":4999999998,\"new_price\":\"4999999999\",\"old_status\":\"pending\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 18:44:08'),
(25, 1, 'seller', 'update_car_post', 'post', 5, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":4999999999,\"new_price\":\"5000000000\",\"old_status\":\"pending\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 18:44:17'),
(26, 1, 'seller', 'create_car_post', 'post', NULL, 'car_post', 'Đăng bài xe mới: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"brand\":null,\"model\":null,\"price\":null,\"status\":\"pending\"}', '2026-04-05 18:52:46'),
(27, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-05 18:53:56'),
(28, 3, 'admin', 'approve_car_post', 'post', 6, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành approved', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":\"pending\",\"new_status\":\"approved\"}', '2026-04-05 18:54:04'),
(29, 3, 'admin', 'approve_car_post', 'post', 5, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành approved', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":\"pending\",\"new_status\":\"approved\"}', '2026-04-05 18:54:07'),
(30, 3, 'admin', 'approve_car_post', 'post', 4, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành approved', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":\"pending\",\"new_status\":\"approved\"}', '2026-04-05 18:54:09'),
(31, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-05 18:54:20'),
(32, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-05 18:55:40'),
(33, 1, 'seller', 'update_car_post', 'post', 6, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":2600000000,\"new_price\":\"2600000000\",\"old_status\":\"approved\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 18:55:51'),
(34, 1, 'seller', 'create_car_post', 'post', NULL, 'car_post', 'Đăng bài xe mới: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"brand\":null,\"model\":null,\"price\":null,\"status\":\"pending\"}', '2026-04-05 19:14:56'),
(35, 1, 'seller', 'create_car_post', 'post', NULL, 'car_post', 'Đăng bài xe mới: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"brand\":null,\"model\":null,\"price\":null,\"status\":\"pending\"}', '2026-04-05 19:43:00'),
(36, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-05 19:43:22'),
(37, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-05 19:43:56'),
(38, 1, 'seller', 'create_car_post', 'post', NULL, 'car_post', 'Đăng bài xe mới: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"brand\":null,\"model\":null,\"price\":null,\"status\":\"pending\"}', '2026-04-05 19:55:19'),
(39, 1, 'seller', 'create_car_post', 'post', NULL, 'car_post', 'Đăng bài xe mới: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"brand\":null,\"model\":null,\"price\":null,\"status\":\"pending\"}', '2026-04-05 20:01:37'),
(40, 1, 'seller', 'update_car_post', 'post', 10, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":1799999999,\"new_price\":\"1800000000\",\"old_status\":\"pending\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 20:02:25'),
(41, 1, 'seller', 'update_car_post', 'post', 9, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":4199999998,\"new_price\":\"4200000000\",\"old_status\":\"pending\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 20:02:34'),
(42, 1, 'seller', 'update_car_post', 'post', 8, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":1799999999,\"new_price\":\"1799999999\",\"old_status\":\"pending\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 20:02:43'),
(43, 1, 'seller', 'update_car_post', 'post', 8, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":1799999999,\"new_price\":\"1799999998\",\"old_status\":\"pending\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 20:02:50'),
(44, 1, 'seller', 'update_car_post', 'post', 8, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":1799999998,\"new_price\":\"1799999998\",\"old_status\":\"pending\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 20:04:26'),
(45, 1, 'seller', 'update_car_post', 'post', 8, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":1799999998,\"new_price\":\"1799999998\",\"old_status\":\"pending\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 20:04:32'),
(46, 1, 'seller', 'update_car_post', 'post', 8, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":1799999998,\"new_price\":\"1799999999\",\"old_status\":\"pending\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 20:04:45'),
(47, 1, 'seller', 'update_car_post', 'post', 8, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":1799999999,\"new_price\":\"1800000000\",\"old_status\":\"pending\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 20:04:55'),
(48, 1, 'seller', 'update_car_post', 'post', 9, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":4200000000,\"new_price\":\"4200000000\",\"old_status\":\"pending\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 20:06:05'),
(49, 1, 'seller', 'update_car_post', 'post', 9, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":4200000000,\"new_price\":\"4200000000\",\"old_status\":\"pending\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 20:06:10'),
(50, 1, 'seller', 'create_car_post', 'post', NULL, 'car_post', 'Đăng bài xe mới: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"brand\":null,\"model\":null,\"price\":null,\"status\":\"pending\"}', '2026-04-05 20:19:23'),
(51, 1, 'seller', 'create_car_post', 'post', NULL, 'car_post', 'Đăng bài xe mới: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"brand\":null,\"model\":null,\"price\":null,\"status\":\"pending\"}', '2026-04-05 20:28:15'),
(52, 1, 'seller', 'create_car_post', 'post', NULL, 'car_post', 'Đăng bài xe mới: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"brand\":null,\"model\":null,\"price\":null,\"status\":\"pending\"}', '2026-04-05 20:43:58'),
(53, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-05 20:45:18'),
(54, 3, 'admin', 'approve_car_post', 'post', 13, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành approved', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":\"pending\",\"new_status\":\"approved\"}', '2026-04-05 20:45:58'),
(55, 3, 'admin', 'approve_car_post', 'post', 12, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành approved', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":\"pending\",\"new_status\":\"approved\"}', '2026-04-05 20:46:00'),
(56, 3, 'admin', 'approve_car_post', 'post', 11, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành approved', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":\"pending\",\"new_status\":\"approved\"}', '2026-04-05 20:46:10'),
(57, 3, 'admin', 'approve_car_post', 'post', 10, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành approved', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":\"pending\",\"new_status\":\"approved\"}', '2026-04-05 20:46:12'),
(58, 3, 'admin', 'approve_car_post', 'post', 9, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành approved', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":\"pending\",\"new_status\":\"approved\"}', '2026-04-05 20:46:15'),
(59, 3, 'admin', 'approve_car_post', 'post', 8, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành approved', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":\"pending\",\"new_status\":\"approved\"}', '2026-04-05 20:46:16'),
(60, 3, 'admin', 'approve_car_post', 'post', 7, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành approved', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":\"pending\",\"new_status\":\"approved\"}', '2026-04-05 20:46:18'),
(61, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-05 20:46:32'),
(62, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-05 20:47:06'),
(63, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-05 20:48:31'),
(64, 1, 'seller', 'update_car_post', 'post', 13, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":3000000000,\"new_price\":\"3000000000\",\"old_status\":\"approved\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 20:49:03'),
(65, 1, 'seller', 'update_car_post', 'post', 12, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":3599999998,\"new_price\":\"3600000000\",\"old_status\":\"approved\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 20:49:14'),
(66, 1, 'seller', 'update_car_post', 'post', 11, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":2499999998,\"new_price\":\"2500000000\",\"old_status\":\"approved\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 20:49:23'),
(67, 1, 'seller', 'create_car_post', 'post', NULL, 'car_post', 'Đăng bài xe mới: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"brand\":null,\"model\":null,\"price\":null,\"status\":\"pending\"}', '2026-04-05 20:59:55'),
(68, 1, 'seller', 'update_car_post', 'post', 14, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":3799999998,\"new_price\":\"3800000000\",\"old_status\":\"pending\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-05 21:00:16'),
(69, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-05 21:00:58'),
(70, 3, 'admin', 'approve_car_post', 'post', 14, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành approved', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":\"pending\",\"new_status\":\"approved\"}', '2026-04-05 21:01:05'),
(71, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-05 21:01:19'),
(72, 7, 'buyer', 'login', 'auth', 7, 'user', 'Lê Vi đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"levi.2395v@gmail.com\",\"login_method\":\"password\"}', '2026-04-06 00:36:02'),
(73, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-06 00:37:20'),
(74, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-06 00:40:01'),
(75, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-06 00:41:10'),
(76, 7, 'seller', 'login', 'auth', 7, 'user', 'Lê Vi đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"levi.2395v@gmail.com\",\"login_method\":\"password+otp\"}', '2026-04-06 00:41:39'),
(77, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-06 00:42:10'),
(78, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-06 02:08:03'),
(79, 7, 'seller', 'login', 'auth', 7, 'user', 'Lê Vi đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"levi.2395v@gmail.com\",\"login_method\":\"password+otp\"}', '2026-04-06 05:45:41'),
(80, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-06 05:47:11'),
(81, 7, 'seller', 'login', 'auth', 7, 'user', 'Lê Vi đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"levi.2395v@gmail.com\",\"login_method\":\"password+otp\"}', '2026-04-06 05:50:34'),
(82, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-06 05:51:53'),
(83, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-06 07:33:12'),
(84, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-06 07:34:57'),
(85, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-07 05:44:06'),
(86, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-07 05:45:12'),
(87, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-07 05:46:33'),
(88, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-07 06:59:34'),
(89, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-07 07:27:17'),
(90, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-07 07:29:41'),
(91, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-07 07:29:59'),
(92, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-07 07:31:37'),
(93, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-07 07:47:42'),
(94, 1, 'seller', 'update_order_status', 'transaction', 95, 'order', 'Cập nhật trạng thái đơn hàng thành confirmed', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_status\":null,\"new_status\":\"confirmed\",\"buyer_id\":2,\"seller_id\":null,\"car_id\":13}', '2026-04-07 07:48:00'),
(95, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-07 07:48:23'),
(96, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-07 14:17:05'),
(97, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-07 16:26:18'),
(98, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-08 21:13:44'),
(99, 3, 'admin', 'approve_car_post', 'post', 8, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành hidden', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":\"approved\",\"new_status\":\"hidden\"}', '2026-04-08 21:14:29'),
(100, 3, 'admin', 'approve_car_post', 'post', 8, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành approved', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":null,\"new_status\":\"approved\"}', '2026-04-08 21:14:32'),
(101, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-08 21:18:15'),
(102, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-08 21:41:24'),
(103, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-08 21:48:49'),
(104, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-08 21:50:18'),
(105, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-08 21:54:05'),
(106, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-08 22:19:57'),
(107, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-08 22:46:11'),
(108, 8, 'buyer', 'login', 'auth', 8, 'user', 'Khôi đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"khoi@gmail.com\",\"login_method\":\"password\"}', '2026-04-09 17:36:16'),
(109, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-09 17:42:55'),
(110, 8, 'buyer', 'login', 'auth', 8, 'user', 'Khôi đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"khoi@gmail.com\",\"login_method\":\"password\"}', '2026-04-09 17:50:27'),
(111, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-09 17:52:01'),
(112, 1, 'seller', 'update_order_status', 'transaction', 108, 'order', 'Cập nhật trạng thái đơn hàng thành confirmed', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_status\":null,\"new_status\":\"confirmed\",\"buyer_id\":2,\"seller_id\":null,\"car_id\":10}', '2026-04-09 17:52:35'),
(113, 1, 'seller', 'update_appointment_status', 'appointment', 2, 'appointment', 'Cập nhật trạng thái lịch hẹn xem xe thành confirmed', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_status\":\"pending\",\"new_status\":\"confirmed\",\"car_id\":1,\"buyer_id\":2,\"preferred_time\":\"2026-04-04T03:00:00.000Z\"}', '2026-04-09 17:52:53'),
(114, 1, 'seller', 'update_car_post', 'post', 14, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":3800000000,\"new_price\":\"3800000000\",\"old_status\":\"approved\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-09 17:57:46'),
(115, 1, 'seller', 'update_car_post', 'post', 14, 'car_post', 'Cập nhật bài đăng xe: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_price\":3800000000,\"new_price\":\"3800000000\",\"old_status\":\"approved\",\"updated_fields\":[\"brand\",\"model_name\",\"year\",\"price\",\"specs\",\"description\",\"hp\",\"acceleration\",\"max_speed\",\"drive_train\",\"transmission\",\"engine\",\"keptImages\"]}', '2026-04-09 17:58:10'),
(116, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-09 18:05:10'),
(117, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-09 18:09:56'),
(118, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"password+otp\"}', '2026-04-09 18:11:19'),
(119, 1, 'seller', 'update_order_status', 'transaction', 112, 'order', 'Cập nhật trạng thái đơn hàng thành confirmed', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_status\":null,\"new_status\":\"confirmed\",\"buyer_id\":2,\"seller_id\":null,\"car_id\":12}', '2026-04-09 18:11:28'),
(120, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-09 18:11:53'),
(121, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"password+otp\"}', '2026-04-09 18:14:11'),
(122, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-09 18:15:41'),
(123, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-09 22:25:56'),
(124, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-09 22:50:19'),
(125, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-09 22:51:32'),
(126, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-10 05:45:32'),
(127, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-10 05:46:40'),
(128, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-10 05:52:04'),
(129, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-10 05:54:36'),
(130, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-10 06:00:35'),
(131, 1, 'seller', 'update_order_status', 'transaction', 124, 'order', 'Cập nhật trạng thái đơn hàng thành confirmed', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_status\":null,\"new_status\":\"confirmed\",\"buyer_id\":2,\"seller_id\":null,\"car_id\":13}', '2026-04-10 06:00:44');
INSERT INTO `activity_logs` (`id`, `user_id`, `role`, `action`, `module`, `target_id`, `target_type`, `description`, `status`, `ip_address`, `user_agent`, `metadata`, `created_at`) VALUES
(132, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-10 06:01:25'),
(133, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-10 06:01:56'),
(134, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-10 06:06:32'),
(135, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-10 06:21:12'),
(136, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-10 06:23:27'),
(137, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-10 06:27:46'),
(138, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-10 07:31:14'),
(139, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-10 07:33:51'),
(140, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-10 07:39:49'),
(141, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-10 07:45:02'),
(142, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-10 08:20:25'),
(143, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-10 08:32:40'),
(144, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-10 08:37:42'),
(145, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-10 08:59:25'),
(146, 1, 'seller', 'new_appointment', 'appointment', NULL, 'appointment', 'Có lịch hẹn xem xe mới cho: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"car_id\":6,\"car_name\":null,\"buyer_id\":2,\"full_name\":\"Kaison\",\"phone_number\":\"0799632854\",\"preferred_time\":\"2026-02-05 \"}', '2026-04-10 09:00:07'),
(147, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-10 09:02:46'),
(148, 1, 'seller', 'update_appointment_status', 'appointment', 5, 'appointment', 'Cập nhật trạng thái lịch hẹn xem xe thành confirmed', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_status\":\"pending\",\"new_status\":\"confirmed\",\"car_id\":6,\"buyer_id\":2,\"preferred_time\":\"2026-02-04T17:00:00.000Z\"}', '2026-04-10 09:03:58'),
(149, 1, 'seller', 'update_appointment_status', 'appointment', 4, 'appointment', 'Cập nhật trạng thái lịch hẹn xem xe thành rejected', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_status\":\"pending\",\"new_status\":\"rejected\",\"car_id\":1,\"buyer_id\":2,\"preferred_time\":\"2026-04-06T07:00:00.000Z\"}', '2026-04-10 09:04:01'),
(150, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-10 09:05:01'),
(151, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-10 12:49:35'),
(152, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-10 12:53:23'),
(153, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-10 12:58:48'),
(154, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-10 14:37:57'),
(155, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-10 14:38:32'),
(156, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-10 14:41:16'),
(157, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-12 17:48:01'),
(158, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-12 17:50:11'),
(159, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-12 18:20:11'),
(160, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-12 18:21:45'),
(161, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-12 18:22:36'),
(162, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-12 18:28:20'),
(163, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-12 18:29:56'),
(164, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-13 05:44:53'),
(165, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-13 05:49:43'),
(166, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-13 05:50:44'),
(167, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-13 06:11:34'),
(168, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-13 06:13:13'),
(169, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-13 06:21:01'),
(170, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-13 06:22:05'),
(171, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-13 06:22:45'),
(172, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-13 14:19:59'),
(173, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-13 14:52:26'),
(174, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-13 14:59:11'),
(175, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-14 07:59:09'),
(176, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-14 08:07:45'),
(177, 1, 'seller', 'update_order_status', 'transaction', 139, 'order', 'Cập nhật trạng thái đơn hàng thành confirmed', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_status\":null,\"new_status\":\"confirmed\",\"buyer_id\":2,\"seller_id\":null,\"car_id\":13}', '2026-04-14 08:08:23'),
(178, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-14 16:25:03'),
(179, 1, 'seller', 'new_appointment', 'appointment', NULL, 'appointment', 'Có lịch hẹn xem xe mới cho: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"car_id\":6,\"car_name\":null,\"buyer_id\":2,\"full_name\":\"Kaison\",\"phone_number\":\"0123456789\",\"preferred_time\":\"2026-02-05 14:00\"}', '2026-04-14 16:27:29'),
(180, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-14 16:45:00'),
(181, 1, 'seller', 'new_appointment', 'appointment', NULL, 'appointment', 'Có lịch hẹn xem xe mới cho: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"car_id\":6,\"car_name\":null,\"buyer_id\":2,\"full_name\":\"Kaison\",\"phone_number\":\"0123456789\",\"preferred_time\":\"2026-02-05 \"}', '2026-04-14 16:47:53'),
(182, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-14 16:54:49'),
(183, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-14 17:03:44'),
(184, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-14 17:11:49'),
(185, 3, 'admin', 'approve_car_post', 'post', 11, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành hidden', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":\"approved\",\"new_status\":\"hidden\"}', '2026-04-14 18:12:11'),
(186, 3, 'admin', 'approve_car_post', 'post', 11, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành approved', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":null,\"new_status\":\"approved\"}', '2026-04-14 18:12:25'),
(187, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-15 05:41:08'),
(188, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-15 05:58:37'),
(189, 2, 'buyer', 'login', 'auth', 2, 'user', 'Kaison đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"kaison@gmail.com\",\"login_method\":\"password\"}', '2026-04-15 05:58:45'),
(190, 9, 'buyer', 'login', 'auth', 9, 'user', 'Khôi đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"dangkhoi14125@gmail.com\",\"login_method\":\"password\"}', '2026-04-15 06:33:52'),
(191, 9, 'buyer', 'login', 'auth', 9, 'user', 'Khôi đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"dangkhoi14125@gmail.com\",\"login_method\":\"password\"}', '2026-04-15 06:41:04'),
(192, 9, 'buyer', 'login', 'auth', 9, 'user', 'Khôi đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"dangkhoi14125@gmail.com\",\"login_method\":\"password\"}', '2026-04-15 07:05:46'),
(193, 1, 'seller', 'new_appointment', 'appointment', NULL, 'appointment', 'Có lịch hẹn xem xe mới cho: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"car_id\":6,\"car_name\":null,\"buyer_id\":9,\"full_name\":\"Khôi\",\"phone_number\":\"0123456789\",\"preferred_time\":\"2026-02-05 \"}', '2026-04-15 07:08:02'),
(194, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-15 07:10:30'),
(195, 9, 'buyer', 'login', 'auth', 9, 'user', 'Khôi đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"dangkhoi14125@gmail.com\",\"login_method\":\"password\"}', '2026-04-15 08:17:36'),
(196, 9, 'buyer', 'login', 'auth', 9, 'user', 'Khôi đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"dangkhoi14125@gmail.com\",\"login_method\":\"google\"}', '2026-04-15 08:17:56'),
(197, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-15 08:18:10'),
(198, 9, 'buyer', 'login', 'auth', 9, 'user', 'Khôi đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"dangkhoi14125@gmail.com\",\"login_method\":\"password\"}', '2026-04-15 08:20:12'),
(199, 9, 'buyer', 'login', 'auth', 9, 'user', 'Khôi đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"dangkhoi14125@gmail.com\",\"login_method\":\"password\"}', '2026-04-15 10:32:00'),
(200, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-15 10:33:37'),
(201, 9, 'buyer', 'login', 'auth', 9, 'user', 'Khôi đăng nhập hệ thống', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"dangkhoi14125@gmail.com\",\"login_method\":\"password\"}', '2026-04-15 11:05:32'),
(202, 1, 'seller', 'new_appointment', 'appointment', NULL, 'appointment', 'Có lịch hẹn xem xe mới cho: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"car_id\":6,\"car_name\":null,\"buyer_id\":9,\"full_name\":\"Khôi\",\"phone_number\":\"0799632854\",\"preferred_time\":\"2026-02-05 \"}', '2026-04-15 11:06:17'),
(203, 1, 'seller', 'login', 'auth', 1, 'user', 'Hoang Anh đăng nhập bằng Google', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"anhhhh253@gmail.com\",\"login_method\":\"google\"}', '2026-04-15 11:08:37'),
(204, 1, 'seller', 'create_car_post', 'post', NULL, 'car_post', 'Đăng bài xe mới: Không rõ tên xe', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"brand\":null,\"model\":null,\"price\":null,\"status\":\"pending\"}', '2026-04-15 11:10:01'),
(205, 1, 'seller', 'delete_car_post', 'post', 9, 'car_post', 'Xoá bài đăng xe: BMW M3', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"price\":4200000000,\"status\":\"approved\"}', '2026-04-15 11:10:21'),
(206, 1, 'seller', 'update_appointment_status', 'appointment', 9, 'appointment', 'Cập nhật trạng thái lịch hẹn xem xe thành confirmed', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_status\":\"pending\",\"new_status\":\"confirmed\",\"car_id\":6,\"buyer_id\":9,\"preferred_time\":\"2026-02-04T17:00:00.000Z\"}', '2026-04-15 11:10:49'),
(207, 1, 'seller', 'update_appointment_status', 'appointment', 8, 'appointment', 'Cập nhật trạng thái lịch hẹn xem xe thành rejected', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_status\":\"pending\",\"new_status\":\"rejected\",\"car_id\":6,\"buyer_id\":9,\"preferred_time\":\"2026-02-04T17:00:00.000Z\"}', '2026-04-15 11:10:51'),
(208, 1, 'seller', 'update_order_status', 'transaction', 160, 'order', 'Cập nhật trạng thái đơn hàng thành confirmed', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"old_status\":null,\"new_status\":\"confirmed\",\"buyer_id\":9,\"seller_id\":null,\"car_id\":6}', '2026-04-15 11:11:05'),
(209, 3, 'admin', 'login', 'auth', 3, 'user', 'System Admin đăng nhập hệ thống bằng OTP', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"email\":\"admin@carhub.com\",\"login_method\":\"password+otp\"}', '2026-04-15 11:11:57'),
(210, 3, 'admin', 'approve_car_post', 'post', 15, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành approved', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":\"pending\",\"new_status\":\"approved\"}', '2026-04-15 11:13:05'),
(211, 3, 'admin', 'approve_car_post', 'post', 15, 'car_post', 'Admin cập nhật trạng thái bài đăng xe \"Không rõ tên xe\" thành hidden', 'success', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0', '{\"seller_id\":1,\"previous_status\":\"approved\",\"new_status\":\"hidden\"}', '2026-04-15 11:13:13');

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
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `hero_image` text DEFAULT NULL,
  `hp` varchar(100) DEFAULT NULL,
  `acceleration` varchar(100) DEFAULT NULL,
  `max_speed` varchar(100) DEFAULT NULL,
  `drive_train` varchar(100) DEFAULT NULL,
  `transmission` varchar(100) DEFAULT NULL,
  `engine` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cars`
--

INSERT INTO `cars` (`id`, `brand`, `model_name`, `year`, `price`, `specs`, `description`, `images`, `seller_id`, `status`, `created_at`, `hero_image`, `hp`, `acceleration`, `max_speed`, `drive_train`, `transmission`, `engine`) VALUES
(1, 'Porsche', 'Taycan Turbo GT', 2024, 3200000000, '', 'Xe điện hiệu năng cao Porsche Taycan Turbo GT mang thiết kế thể thao hiện đại, khả năng tăng tốc cực nhanh cùng công nghệ tiên tiến từ Porsche. Xe sử dụng hệ dẫn động 2 cầu AWD với 2 động cơ điện mạnh mẽ, mang lại trải nghiệm lái vượt trội, phù hợp cho cả đường phố và đường đua. Nội thất sang trọng, tích hợp nhiều công nghệ thông minh và hệ thống hỗ trợ lái cao cấp.', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1773469842/carhub_assets/d12fagegmzubt2vewhp7.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1773469908/carhub_assets/f6dlbslj3qrgs7mtgjjv.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775414193/carhub/cars/nlhpsto6jyssbhzebe8q.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775414194/carhub/cars/rkxtkivz2o9au84auw6e.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775414195/carhub/cars/aqfeiocrzla61myihd38.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775414196/carhub/cars/ljtbfhcy2rbdszcqvhcm.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775414197/carhub/cars/ckxctcuytxpdpw0kvydw.jpg', 1, 'approved', '2026-03-10 07:06:07', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775312124/carhub/cars/wh70cim4krxtyqzuu6sf.jpg', '1100HP', '2.2s', '305 km/h', 'AWD', 'Single-speed (Electric)', 'Dual Electric Motor (EV)'),
(4, 'Porsche', '718 Spyder RS', 2024, 4500000000, '', 'Porsche 718 Spyder RS là mẫu roadster hiệu năng cao, mang DNA đường đua với động cơ hút khí tự nhiên 4.0L lấy từ GT4 RS. Xe sở hữu khả năng tăng tốc ấn tượng, âm thanh động cơ đặc trưng và cảm giác lái thuần chất thể thao. Thiết kế mui trần kết hợp khí động học tối ưu giúp xe vừa mạnh mẽ vừa mang lại trải nghiệm lái đầy cảm xúc trên mọi cung đường.', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775413927/carhub/cars/lcaogmc9hr7azaubcwis.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775413928/carhub/cars/lylrexv12zx4jc1twe0x.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775413930/carhub/cars/iho8kfytwfqcmypt3wi3.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775413932/carhub/cars/gje6bjxwybjbgw3uyatb.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775413933/carhub/cars/pobp4xiebmw4iu1tnjk1.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775413935/carhub/cars/kkfqvwivrewcpfhqkzxc.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775413936/carhub/cars/oknmtgvle8av4qdrcbef.webp', 1, 'approved', '2026-04-05 18:32:18', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775413938/carhub/cars/fc6yg6rpn0pa7lnzwxuj.webp', '500HP', '3.4s', '3.4s', 'RWD', 'PDK 7 ', '4.0L Boxer 6'),
(5, 'Porsche', '911 GT3 RS', 2025, 5000000000, '', 'Porsche 911 GT3 RS là mẫu xe thể thao hiệu năng cao thuần chất đường đua, nổi bật với thiết kế khí động học cực đoan và cánh gió lớn đặc trưng. Xe sử dụng động cơ 4.0L hút khí tự nhiên, cho khả năng tăng tốc mạnh mẽ và âm thanh đầy phấn khích. Hệ thống khí động học chủ động (DRS) cùng lực ép lớn giúp xe đạt độ ổn định vượt trội ở tốc độ cao, mang lại trải nghiệm lái đỉnh cao cả trên đường phố lẫn đường đua.', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775414580/carhub/cars/kxuga01ck5zjm44inhar.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775414581/carhub/cars/m8y6wo8nip3vnvzb2odd.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775414583/carhub/cars/spu2a4kiqgui6foqhzmq.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775414584/carhub/cars/k6sjmrticfbr2dfhehwv.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775414585/carhub/cars/oknxwd9j7unwhxqt3fnr.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775414587/carhub/cars/elgfiul8us60kziim4pk.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775414588/carhub/cars/ezquumt24z8w67vknym8.webp', 1, 'approved', '2026-04-05 18:43:10', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775414590/carhub/cars/uehfbwhvritowt1cymzc.webp', '525HP', '3.2s', '296 km/h', 'RWD', 'PDK 7', '4.0L Boxer 6'),
(6, 'Porsche', 'Panamera 4 E-Hybrid Executive ', 2026, 2600000000, '', 'Porsche Panamera 4 E-Hybrid Executive 2026 là mẫu sedan hạng sang kết hợp hoàn hảo giữa hiệu suất thể thao và sự tiện nghi cao cấp. Xe sử dụng hệ truyền động plug-in hybrid với động cơ V6 tăng áp kép và motor điện, mang lại khả năng vận hành mạnh mẽ nhưng vẫn tiết kiệm nhiên liệu. Phiên bản Executive có trục cơ sở kéo dài, tăng không gian cho hàng ghế sau, phù hợp cho nhu cầu di chuyển sang trọng và thoải mái. Thiết kế hiện đại, nội thất cao cấp cùng nhiều công nghệ hỗ trợ lái giúp xe trở thành lựa chọn lý tưởng cho cả công việc và trải nghiệm cá nhân.', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775415154/carhub/cars/arf8nbep9viptirdwz9r.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775415157/carhub/cars/unhqxbsp831t98rlmt6y.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775415159/carhub/cars/x7qrbajlgdrpucqxfc7u.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775415160/carhub/cars/i0l710dk2w25eq3iyi0l.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775415161/carhub/cars/wc84e4elfvcyr3dtinzm.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775415163/carhub/cars/wnkadqa5hd2udncydh2u.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775415164/carhub/cars/u5po0gm35vuoxfydiwc6.jpg', 1, 'approved', '2026-04-05 18:52:46', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775415166/carhub/cars/yqb978q3nmhsvlvhig3r.jpg', '470HP', '4.2s', '280 km/h', 'AWD', 'PDK 8', '2.9L V6 Twin-Turbo + Motor điện (Plug-in Hybrid)'),
(7, 'Mercedes-Benz', 'AMG S63 E Performance', 2023, 1200000000, '', 'Mercedes-AMG S63 E Performance là mẫu sedan hiệu năng cao kết hợp giữa sự sang trọng đỉnh cao của S-Class và sức mạnh vượt trội từ hệ truyền động hybrid. Xe sử dụng động cơ V8 4.0L tăng áp kép kết hợp motor điện, cho tổng công suất gần 800 mã lực, mang lại khả năng tăng tốc cực nhanh. Nội thất cao cấp với công nghệ hiện đại, hệ thống treo tiên tiến và dẫn động 4 bánh toàn thời gian giúp xe vừa êm ái vừa mạnh mẽ, phù hợp cho cả di chuyển hằng ngày lẫn trải nghiệm hiệu suất cao.', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775416480/carhub/cars/y3tgjcqebbhvsvtycrao.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775416483/carhub/cars/zs7byofztt1i7pb4hsn8.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775416486/carhub/cars/z6qnqpasrqbkpk0sjyat.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775416489/carhub/cars/pirxcmeax7w6uujj0l1m.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775416491/carhub/cars/t43c4vuutmumv9zyowfj.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775416493/carhub/cars/ksmu86ikkczidriyvbjr.webp', 1, 'approved', '2026-04-05 19:14:56', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775416495/carhub/cars/kcge2z7voshrayqey5hf.webp', '791HP', '3.3s', '250 km/h', 'AWD', 'AMG Speedshift MCT 9', '4.0L V8 Biturbo + Motor điện (Plug-in Hybrid)'),
(8, 'Mercedes-Benz', 'Maybach S680 4MATIC', 2019, 1800000000, '', 'Mercedes-Maybach S680 4MATIC là mẫu sedan siêu sang hàng đầu, đại diện cho sự đẳng cấp và tinh tế của Mercedes-Benz. Xe sử dụng động cơ V12 6.0L tăng áp kép, mang lại sức mạnh vượt trội nhưng vẫn vận hành cực kỳ êm ái. Nội thất được thiết kế theo chuẩn hạng thương gia với ghế massage, vật liệu da cao cấp, hệ thống âm thanh Burmester và không gian rộng rãi tối đa cho hàng ghế sau. Với hệ dẫn động 4MATIC và hệ thống treo khí nén tiên tiến, xe mang lại trải nghiệm di chuyển mượt mà, yên tĩnh và sang trọng bậc nhất.', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775419466/carhub/cars/baacqroxgt0woptmigc6.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775419467/carhub/cars/mtmy9ojgyvi8wfhnnush.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775419468/carhub/cars/bbq3bckwzbipf6bhu7hi.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775419470/carhub/cars/wt2whet3md3fnkqy295v.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775419471/carhub/cars/bl4aaommcigesshqbbe9.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775419472/carhub/cars/phcwithbdv3v5d4wwsdd.webp', 1, 'approved', '2026-04-05 19:43:00', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775418179/carhub/cars/cn5ekmh6w7ys1hei4sta.jpg', '612HP', '4.5s', '250 km/h', 'AWD (4MATIC)', 'Automatic 9', '6.0L V12 Biturbo'),
(10, 'BMW', '3 Series', 2023, 1800000000, '', 'BMW 3 Series là mẫu sedan hạng sang cỡ nhỏ nổi bật với sự cân bằng giữa hiệu suất vận hành và tính tiện nghi. Xe sở hữu thiết kế hiện đại, nội thất cao cấp cùng hệ thống công nghệ tiên tiến. Động cơ tăng áp mạnh mẽ kết hợp với khả năng điều khiển linh hoạt giúp 3 Series mang lại trải nghiệm lái thể thao nhưng vẫn phù hợp cho nhu cầu sử dụng hằng ngày.', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775419292/carhub/cars/wfiihpklk5sol6hiyqvv.avif,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775419293/carhub/cars/ld5gypmkm8ybd8sle4ss.avif,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775419294/carhub/cars/hntehdiu4sqgdsm1vocc.avif,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775419295/carhub/cars/tvbmvyjgusyon0wq9xe9.avif,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775419296/carhub/cars/jg9wtryiamh9hmsncvtd.avif', 1, 'approved', '2026-04-05 20:01:37', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775419297/carhub/cars/jszxmwusvhxbdxkhfsq8.avif', '258HP', '5.8s', '250 km/h', 'RWD', 'Automatic 8 (Steptronic)', '2.0L I4-Turbo'),
(11, 'AUDI', 'E-Tron GT', 2022, 2500000000, '', 'Audi e-tron GT là mẫu sedan thuần điện cao cấp, kết hợp giữa thiết kế thể thao và công nghệ hiện đại. Xe sử dụng hệ dẫn động quattro với hai motor điện, mang lại khả năng tăng tốc mượt mà và vận hành mạnh mẽ. Nội thất sang trọng với nhiều công nghệ tiên tiến, cùng khả năng vận hành êm ái và thân thiện môi trường, giúp e-tron GT trở thành lựa chọn lý tưởng trong phân khúc xe điện hiệu năng cao.', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775420356/carhub/cars/xvhj8bazc4vvgd8vnpon.avif,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775420359/carhub/cars/arj21ey1oa1z0btj0hn6.avif,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775420360/carhub/cars/gyuyznwi434x4aupyegl.avif', 1, 'approved', '2026-04-05 20:19:23', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775420362/carhub/cars/sedhdqt1wbiiqdzzauqi.avif', '530HP', '4.1s', '245 km/h', 'AWD', 'Single-speed (Electric)', 'Dual Electric Motor (EV)'),
(12, 'AUDI', 'A8 L', 2022, 3600000000, '', 'Audi A8 L là mẫu sedan hạng sang cao cấp với thiết kế tinh tế, hiện đại và tập trung vào công nghệ. Xe sở hữu không gian nội thất rộng rãi nhờ trục cơ sở kéo dài, mang lại sự thoải mái tối đa cho hàng ghế sau. Hệ thống treo khí nén, dẫn động quattro cùng công nghệ hỗ trợ lái tiên tiến giúp xe vận hành êm ái và ổn định. Audi A8 L là lựa chọn lý tưởng cho khách hàng tìm kiếm sự sang trọng, yên tĩnh và công nghệ hàng đầu.', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775420886/carhub/cars/fjheabga90oowosp4xnn.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775420888/carhub/cars/rtsg7ba7lswnkffwt6x3.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775420891/carhub/cars/w7mjddlx4sfuoy2bcitx.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775420893/carhub/cars/xsvinl2x5hl1cnrbboxu.jpg', 1, 'approved', '2026-04-05 20:28:15', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775420894/carhub/cars/zgc2itrdgp4odwu62cys.jpg', '340HP', '5.6s', '250 km/h', 'AWD', 'Automatic 8 (Tiptronic)', '3.0L V6 Turbo - Mild Hybrid'),
(13, 'Ford ', 'Mustang Eco Boots Fastback', 2023, 3000000000, '', 'Ford Mustang 2026 là mẫu xe thể thao cơ bắp mang đậm phong cách Mỹ với thiết kế mạnh mẽ và âm thanh động cơ đặc trưng. Xe sử dụng động cơ V8 5.0L hút khí tự nhiên, mang lại sức mạnh ấn tượng và cảm giác lái đầy phấn khích. Nội thất được nâng cấp với màn hình kỹ thuật số hiện đại, kết hợp cùng nhiều công nghệ hỗ trợ lái. Mustang là lựa chọn hoàn hảo cho những ai yêu thích tốc độ và cá tính riêng biệt.', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775421831/carhub/cars/shxcnmsubhvuvzfaasyb.jpg,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775421832/carhub/cars/rckap9udq4xyksszl6pe.avif,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775421833/carhub/cars/rkesxinlpfvbb5ljsugb.avif,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775421834/carhub/cars/rhpsnv0wgydtdhjvsf4w.avif,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775421835/carhub/cars/km0zyfjmgch5kmfgnehb.avif', 1, 'approved', '2026-04-05 20:43:58', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775421837/carhub/cars/oawqqy04qyjrnethavat.avif', '486HP', '4.3s', '250 km/h', 'RWD', 'Automatic 10 ', '5.0L V8 '),
(14, 'Ford ', 'Mustang Dark Horse', 2023, 3800000000, '', 'Ford Mustang Dark Horse là phiên bản hiệu năng cao nhất của dòng Mustang thế hệ mới, được thiết kế dành cho cả đường phố và đường đua. Xe sử dụng động cơ V8 5.0L mạnh mẽ, kết hợp cùng hệ thống khung gầm và khí động học được nâng cấp để tối ưu khả năng vận hành. Với thiết kế hầm hố, âm thanh uy lực và cảm giác lái thể thao thuần chất, Mustang Dark Horse là lựa chọn hoàn hảo cho những người đam mê tốc độ và trải nghiệm lái đỉnh cao.', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775422784/carhub/cars/p2tv4r6ekwlzrpxbmab4.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775422785/carhub/cars/b1pbaecoqgmuabsgwvc0.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775422787/carhub/cars/ilgm9pz3idbqj4uyfkcw.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775422789/carhub/cars/qtsx2mzpasyhwx0vmuir.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1775422791/carhub/cars/kb5d9jt5uvrobb78qaxt.webp', 1, 'approved', '2026-04-05 20:59:55', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1775422794/carhub/cars/z8motijqvqbben537nij.webp', '500HP', '3.7s', '267 km/h ', 'RWD', '6 - Speed Manual Transmission', '5.0L V8 (Coyote)'),
(15, 'Porsche', 'Taycan Turbo GT', 2025, 5500000000, '', '', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1776251398/carhub/cars/swacglmi59dyvoyssyrx.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1776251399/carhub/cars/mp8ormcp7emrmbog8pfj.webp,https://res.cloudinary.com/dtzfgob4p/image/upload/v1776251400/carhub/cars/ptvjsn1a4wwqsli9eztx.webp', 1, '', '2026-04-15 11:10:01', 'https://res.cloudinary.com/dtzfgob4p/image/upload/v1776251401/carhub/cars/aksuhtmu3qpm9kp2oix0.webp', '500HP', '4.5s', '290 km/h', 'AWD (4MATIC)', 'Automatic 8', '3.0L I6 Twin-Turbo');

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
  `order_status` enum('pending','processing','confirmed','shipping','delivered','cancelled','paid_waiting_seller_confirm') DEFAULT NULL,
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
(108, 2, 10, 1800000000.00, 50000000.00, 1750000000.00, 'Kaison', '0123456789', 'Tháp C4 - Chung cư Picity, 9A, Đường Thạnh Xuân 13, Khu phố 55, Phường Thới An, Thuận An, Ho Chi Minh City, 71515, Vietnam', 'confirmed', 'momo', 'deposit_fixed_50m_per_order', 'paid', '4722695177', '2026-04-07 21:16:36', '2026-04-07 14:16:16'),
(112, 2, 12, 3600000000.00, 50000000.00, 3550000000.00, 'Kaison', '0123456789', 'Tháp C4 - Chung cư Picity, 9A, Đường Thạnh Xuân 13, Khu phố 55, Phường Thới An, Thuận An, Ho Chi Minh City, 71515, Vietnam', 'confirmed', 'momo', 'deposit_fixed_50m_per_order', 'paid', '4722935482', '2026-04-09 05:07:53', '2026-04-08 22:07:28'),
(113, 2, 5, 5000000000.00, 50000000.00, 4950000000.00, 'Kaison', '0123456789', 'Tháp C4 - Chung cư Picity, 9A, Đường Thạnh Xuân 13, Khu phố 55, Phường Thới An, Thuận An, Ho Chi Minh City, 71515, Vietnam', 'paid_waiting_seller_confirm', 'momo', 'deposit_fixed_50m_per_order', 'paid', '4722915641', '2026-04-09 05:18:46', '2026-04-08 22:18:33'),
(114, NULL, 14, 3800000000.00, 50000000.00, 3750000000.00, 'Khôi', '0123456789', 'Công viên Phần mềm Quang Trung, Khu Trung tâm, Khu phố 31, Phường Trung Mỹ Tây, Thuận An, Ho Chi Minh City, 71507, Vietnam', 'paid_waiting_seller_confirm', 'momo', 'deposit_fixed_50m_per_order', 'unpaid', NULL, NULL, '2026-04-09 17:40:33'),
(115, 2, 13, 3000000000.00, 50000000.00, 2950000000.00, 'Kaison', '0123456789', 'Tháp C4 - Chung cư Picity, 9A, Đường Thạnh Xuân 13, Khu phố 55, Phường Thới An, Thuận An, Ho Chi Minh City, 71515, Vietnam', 'paid_waiting_seller_confirm', 'momo', 'deposit_fixed_50m_per_order', 'unpaid', NULL, NULL, '2026-04-09 17:43:09'),
(116, 2, 12, 3600000000.00, 50000000.00, 3550000000.00, 'Kaison', '0123456789', 'Tháp C4 - Chung cư Picity, 9A, Đường Thạnh Xuân 13, Khu phố 55, Phường Thới An, Thuận An, Ho Chi Minh City, 71515, Vietnam', 'paid_waiting_seller_confirm', 'momo', 'deposit_fixed_50m_per_order', 'paid', '4723094843', '2026-04-10 00:49:49', '2026-04-09 17:49:31'),
(117, NULL, 13, 3000000000.00, 50000000.00, 2950000000.00, 'Khôi', '0123456789', 'Công viên Phần mềm Quang Trung, Khu Trung tâm, Khu phố 31, Phường Trung Mỹ Tây, Thuận An, Ho Chi Minh City, 71507, Vietnam', 'paid_waiting_seller_confirm', 'momo', 'deposit_fixed_50m_per_order', 'paid', '4723114509', '2026-04-10 00:51:19', '2026-04-09 17:50:46'),
(118, 2, 4, 4500000000.00, 50000000.00, 4450000000.00, 'Kaison', '0123456789', 'Tháp C4 - Chung cư Picity, 9A, Đường Thạnh Xuân 13, Khu phố 55, Phường Thới An, Thuận An, Ho Chi Minh City, 71515, Vietnam', 'paid_waiting_seller_confirm', 'momo', 'deposit_fixed_50m_per_order', 'paid', '4723153529', '2026-04-10 12:46:01', '2026-04-10 05:45:46'),
(129, 2, 13, 3000000000.00, 50000000.00, 2950000000.00, 'Kaison', '0123456789', 'Chung cư Picity High Park (Gò Sao), 9A, Phường Thới An, Thuận An, Ho Chi Minh City, Vietnam', 'paid_waiting_seller_confirm', 'momo', 'deposit_fixed_50m_per_order', 'unpaid', NULL, NULL, '2026-04-10 12:49:54'),
(133, 2, 14, 3800000000.00, 50000000.00, 3750000000.00, 'Kaison', '0123456789', 'Chung cư Picity High Park (Gò Sao), 9A, Phường Thới An, Thuận An, Ho Chi Minh City, Vietnam', 'paid_waiting_seller_confirm', 'momo', 'deposit_fixed_50m_per_order', 'unpaid', NULL, NULL, '2026-04-12 17:50:46'),
(134, 2, 13, 3000000000.00, 50000000.00, 2950000000.00, 'Kaison', '0123456789', 'Chung cư Picity High Park (Gò Sao), 9A, Phường Thới An, Thuận An, Ho Chi Minh City, Vietnam', '', 'momo', 'deposit_fixed_50m_per_order', 'unpaid', NULL, NULL, '2026-04-12 18:20:31'),
(135, 2, 13, 3000000000.00, 50000000.00, 2950000000.00, 'Kaison', '0123456789', 'Chung cư Picity High Park (Gò Sao), 9A, Phường Thới An, Thuận An, Ho Chi Minh City, Vietnam', 'paid_waiting_seller_confirm', 'momo', 'deposit_fixed_50m_per_order', 'unpaid', NULL, NULL, '2026-04-12 18:22:45'),
(136, 2, 13, 3000000000.00, 50000000.00, 2950000000.00, 'Kaison', '0123456789', 'Chung cư Picity High Park (Gò Sao), 9A, Phường Thới An, Thuận An, Ho Chi Minh City, Vietnam', '', 'momo', 'deposit_fixed_50m_per_order', 'unpaid', NULL, NULL, '2026-04-13 05:48:14'),
(137, 2, 12, 3600000000.00, 50000000.00, 3550000000.00, 'Kaison', '0123456789', 'Chung cư Picity High Park (Gò Sao), 9A, Phường Thới An, Thuận An, Ho Chi Minh City, Vietnam', 'paid_waiting_seller_confirm', 'momo', 'deposit_fixed_50m_per_order', 'paid', '4723579042', '2026-04-13 13:12:34', '2026-04-13 06:12:13'),
(139, 2, 13, 6800000000.00, 50000000.00, 6750000000.00, 'Kaison', '0123456789', 'Tháp C4 - Chung cư Picity, 9A, Đường Thạnh Xuân 13, Khu phố 55, Phường Thới An, Thuận An, Ho Chi Minh City, 71515, Vietnam', 'confirmed', 'momo', 'deposit_fixed_50m_per_order', 'paid', '4723778076', '2026-04-14 15:05:58', '2026-04-14 08:05:24'),
(140, 2, 6, 2600000000.00, 50000000.00, 2550000000.00, 'Kaison', '0123456789', 'Tháp C4 - Chung cư Picity, 9A, Đường Thạnh Xuân 13, Khu phố 55, Phường Thới An, Thuận An, Ho Chi Minh City, 71515, Vietnam', '', 'momo', 'deposit_fixed_50m_per_order', 'failed', '4723789753', '2026-04-14 23:31:37', '2026-04-14 16:31:00'),
(141, 2, 6, 2600000000.00, 50000000.00, 2550000000.00, 'Kaison', '0123456789', 'Tháp C4 - Chung cư Picity, 9A, Đường Thạnh Xuân 13, Khu phố 55, Phường Thới An, Thuận An, Ho Chi Minh City, 71515, Vietnam', '', 'momo', 'deposit_fixed_50m_per_order', 'failed', '4723849526', '2026-04-14 23:32:16', '2026-04-14 16:31:54'),
(142, 2, 6, 2600000000.00, 50000000.00, 2550000000.00, 'Kaison', '0123456789', 'Tháp C4 - Chung cư Picity, 9A, Đường Thạnh Xuân 13, Khu phố 55, Phường Thới An, Thuận An, Ho Chi Minh City, 71515, Vietnam', '', 'momo', 'deposit_fixed_50m_per_order', 'failed', '4723829521', '2026-04-14 23:33:03', '2026-04-14 16:32:42'),
(143, 2, 6, 2600000000.00, 50000000.00, 2550000000.00, 'Kaison', '0123456789', 'Tháp C4 - Chung cư Picity, 9A, Đường Thạnh Xuân 13, Khu phố 55, Phường Thới An, Thuận An, Ho Chi Minh City, 71515, Vietnam', 'paid_waiting_seller_confirm', 'momo', 'deposit_fixed_50m_per_order', 'paid', '4723789784', '2026-04-14 23:33:38', '2026-04-14 16:33:21'),
(144, 2, 6, 2600000000.00, 50000000.00, 2550000000.00, 'Kaison', '0123456789', 'District 12, Ho Chi Minh City, Vietnam', '', 'momo', 'deposit_fixed_50m_per_order', 'unpaid', NULL, NULL, '2026-04-14 16:51:21'),
(145, 2, 6, 2600000000.00, 50000000.00, 2550000000.00, 'Kaison', '0123456789', 'District 12, Ho Chi Minh City, Vietnam', '', 'momo', 'deposit_fixed_50m_per_order', 'failed', '4723862374', '2026-04-15 12:42:23', '2026-04-15 05:41:43'),
(146, 2, 6, 2600000000.00, 50000000.00, 2550000000.00, 'Kaison', '0123456789', 'District 12, Ho Chi Minh City, Vietnam', '', 'momo', 'deposit_fixed_50m_per_order', 'failed', '4723872224', '2026-04-15 12:45:27', '2026-04-15 05:44:57'),
(147, 2, 6, 2600000000.00, 50000000.00, 2550000000.00, 'Kaison', '0123456789', 'District 12, Ho Chi Minh City, Vietnam', '', 'momo', 'deposit_fixed_50m_per_order', 'unpaid', NULL, NULL, '2026-04-15 05:46:07'),
(158, NULL, 10, 1800000000.00, 50000000.00, 1750000000.00, 'Khôi', '0123456789', 'Nguyễn Văn Tố, Khu phố 35, Phường Phú Thọ Hòa, Ho Chi Minh City, 72012, Vietnam', 'paid_waiting_seller_confirm', 'momo', 'deposit_fixed_50m_per_order', 'paid', '4723892835', '2026-04-15 13:35:49', '2026-04-15 06:34:53'),
(159, NULL, 6, 2600000000.00, 50000000.00, 2550000000.00, 'Khôi', '0123456789', 'Tháp C4 - Chung cư Picity, 9A, Đường Thạnh Xuân 13, Khu phố 55, Phường Thới An, Thuận An, Ho Chi Minh City, 71515, Vietnam', '', 'momo', 'deposit_fixed_50m_per_order', 'unpaid', NULL, NULL, '2026-04-15 07:09:40'),
(160, NULL, 6, 2600000000.00, 50000000.00, 2550000000.00, 'Khôi', '0123456789', 'Chung cư Picity High Park (Gò Sao), 9A, Phường Thới An, Thuận An, Ho Chi Minh City, Vietnam', 'confirmed', 'momo', 'deposit_fixed_50m_per_order', 'paid', '4724018437', '2026-04-15 18:07:29', '2026-04-15 11:07:18');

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
(113, 108, 10, 1800000000.00, '2026-04-07 14:16:16'),
(117, 112, 12, 3600000000.00, '2026-04-08 22:07:28'),
(118, 113, 5, 5000000000.00, '2026-04-08 22:18:33'),
(119, 114, 14, 3800000000.00, '2026-04-09 17:40:33'),
(120, 115, 13, 3000000000.00, '2026-04-09 17:43:09'),
(121, 116, 12, 3600000000.00, '2026-04-09 17:49:31'),
(122, 117, 13, 3000000000.00, '2026-04-09 17:50:46'),
(123, 118, 4, 4500000000.00, '2026-04-10 05:45:46'),
(134, 129, 13, 3000000000.00, '2026-04-10 12:49:54'),
(138, 133, 14, 3800000000.00, '2026-04-12 17:50:46'),
(139, 134, 13, 3000000000.00, '2026-04-12 18:20:31'),
(140, 135, 13, 3000000000.00, '2026-04-12 18:22:45'),
(141, 136, 13, 3000000000.00, '2026-04-13 05:48:14'),
(142, 137, 12, 3600000000.00, '2026-04-13 06:12:13'),
(144, 139, 13, 3000000000.00, '2026-04-14 08:05:24'),
(145, 139, 14, 3800000000.00, '2026-04-14 08:05:24'),
(146, 140, 6, 2600000000.00, '2026-04-14 16:31:00'),
(147, 141, 6, 2600000000.00, '2026-04-14 16:31:54'),
(148, 142, 6, 2600000000.00, '2026-04-14 16:32:42'),
(149, 143, 6, 2600000000.00, '2026-04-14 16:33:21'),
(150, 144, 6, 2600000000.00, '2026-04-14 16:51:21'),
(151, 145, 6, 2600000000.00, '2026-04-15 05:41:43'),
(152, 146, 6, 2600000000.00, '2026-04-15 05:44:57'),
(153, 147, 6, 2600000000.00, '2026-04-15 05:46:07'),
(164, 158, 10, 1800000000.00, '2026-04-15 06:34:53'),
(165, 159, 6, 2600000000.00, '2026-04-15 07:09:40'),
(166, 160, 6, 2600000000.00, '2026-04-15 11:07:18');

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
<<<<<<< HEAD
(1, 'Hoang Anh', 'anhhhh253@gmail.com', '$2b$10$rOqaQquFWK/J8rUkFt2IbOYwJ1XP9658gOrZPn2UvzPhtn8axqozW', 'seller', '0123456789', NULL, '2026-03-07 08:44:55', '9743d528e55d0fca4e7a5313141aa6a93ebb19abd280bf3269b4dc5fd4295eb8', 1776185907752, 'Porsche Sài Gòn, Đường D2, Khu phố 6, Phường Tân Thuận, Ho Chi Minh City, 72800, Vietnam'),
(2, 'Kaison', 'kaison@gmail.com', '$2b$10$3HuS2TM2WuSWsdo2MiuUjuMvxz7u8SV27k.YrXzTHDg5EFGTFT/gS', 'buyer', '0123456789', NULL, '2026-03-07 08:46:33', NULL, NULL, 'District 12, Ho Chi Minh City, Vietnam'),
=======
(1, 'Hoang Anh', 'congchuabongbongs23@gmail.com', '$2b$10$N9JWDs.VteZExX9UUT8CVO4QxFik6kNAD/ah8TxH5vuWY0mSm.hL.', 'seller', '0123456789', NULL, '2026-03-07 08:44:55', NULL, NULL, 'Porsche Sài Gòn, Đường D2, Khu phố 6, Phường Tân Thuận, Ho Chi Minh City, 72800, Vietnam'),
(2, 'Kaison', 'kaison@gmail.com', '$2b$10$3HuS2TM2WuSWsdo2MiuUjuMvxz7u8SV27k.YrXzTHDg5EFGTFT/gS', 'buyer', '0123456789', NULL, '2026-03-07 08:46:33', NULL, NULL, 'Tháp C4 - Chung cư Picity, 9A, Đường Thạnh Xuân 13, Khu phố 55, Phường Thới An, Thuận An, Ho Chi Minh City, 71515, Vietnam'),
>>>>>>> 577a6473924156764bd0d7d7ab68acb81805588c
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
(2, 1, 1, 2, 'Kaison', '0123456789', '2026-04-04 10:00:00', '', 'confirmed', '2026-04-02 20:07:44'),
(3, 1, 1, 2, 'Kaison', '0123456789', '2026-04-04 10:00:00', '', 'confirmed', '2026-04-03 08:46:33'),
(4, 1, 1, 2, 'Kaison', '0123456789', '2026-04-06 14:00:00', '', 'rejected', '2026-04-05 09:03:37'),
(5, 6, 1, 2, 'Kaison', '0799632854', '2026-02-05 00:00:00', 'x', 'confirmed', '2026-04-10 09:00:07'),
(6, 6, 1, 2, 'Kaison', '0123456789', '2026-02-05 14:00:00', 'Maybe later than expected ', 'pending', '2026-04-14 16:27:29'),
(7, 6, 1, 2, 'Kaison', '0123456789', '2026-02-05 00:00:00', '', 'pending', '2026-04-14 16:47:53'),
(8, 6, 1, 9, 'Khôi', '0123456789', '2026-02-05 00:00:00', '', 'rejected', '2026-04-15 07:08:02'),
(9, 6, 1, 9, 'Khôi', '0799632854', '2026-02-05 00:00:00', '', 'confirmed', '2026-04-15 11:06:17');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `activity_logs`
--
ALTER TABLE `activity_logs`
  ADD PRIMARY KEY (`id`);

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
-- AUTO_INCREMENT for table `activity_logs`
--
ALTER TABLE `activity_logs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=212;

--
-- AUTO_INCREMENT for table `cars`
--
ALTER TABLE `cars`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `cart`
--
ALTER TABLE `cart`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=161;

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=167;

--
-- AUTO_INCREMENT for table `revenue_stats`
--
ALTER TABLE `revenue_stats`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `viewingrequests`
--
ALTER TABLE `viewingrequests`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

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
