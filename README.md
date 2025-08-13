# Hướng dẫn cài đặt dự án Drupal

## Mục lục
- [1. Clone source code](#1-clone-source-code)
- [2. Cài đặt thư viện qua Composer](#2-cài-đặt-thư-viện-qua-composer)
- [3. Cấu hình settings.php](#3-cấu-hình-settingsphp)
- [4. Import database](#4-import-database)
- [5. Chạy site](#5-chạy-site)
- [6. Troubleshooting](#6-troubleshooting)

## Yêu cầu hệ thống
- PHP >= 8.1
- MySQL/MariaDB >= 5.7
- Composer
- Apache/Nginx hoặc PHP built-in server

## 1. Clone source code

```bash
git clone <repository_url>
cd <project_folder>
```

## 2. Cài đặt thư viện qua Composer

```bash
composer install
```

**Lưu ý**: Đảm bảo Composer đã được cài đặt trên hệ thống.

## 3. Cấu hình settings.php

### 3.1. Sao chép file mẫu

```bash
cp web/sites/default/default.settings.php web/sites/default/settings.php
```

### 3.2. Cấu hình database

Chỉnh sửa file `web/sites/default/settings.php` và thêm cấu hình database:

```php
$databases['default']['default'] = [
  'database' => 'tên_database',
  'username' => 'tên_user',
  'password' => 'mật_khẩu',
  'host' => 'localhost',
  'port' => '3306',
  'driver' => 'mysql',
  'prefix' => '',
  'collation' => 'utf8mb4_general_ci',
];
```

### 3.3. Thiết lập quyền file

```bash
chmod 644 web/sites/default/settings.php
mkdir -p web/sites/default/files
chmod 775 web/sites/default/files
```

## 4. Import database

### 4.1. Tạo database

```bash
mysql -u root -p
CREATE DATABASE tên_database CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
GRANT ALL PRIVILEGES ON tên_database.* TO 'tên_user'@'localhost' IDENTIFIED BY 'mật_khẩu';
FLUSH PRIVILEGES;
EXIT;
```

### 4.2. Import file SQL

```bash
mysql -u <username> -p <database_name> < database/dump.sql
```

## 5. Chạy site

### 5.1. Sử dụng PHP built-in server (Development)

```bash
cd web
php -S localhost:8000
```

### 5.2. Sử dụng Apache/Nginx (Production)

Cấu hình virtual host trỏ đến thư mục `web/` của dự án.

### 5.3. Truy cập website

http://<your-domain>/about-us

### 5.4. Truy cập website admin

username: admin
password: itctest