-- DEVELOPER: MARAND
-- DATABASE FILE FOR THE PROJECT --

DROP DATABASE IF EXISTS CWSMS;
CREATE DATABASE CWSMS;
USE CWSMS;

CREATE TABLE Package (
    PackageNumber INT PRIMARY KEY AUTO_INCREMENT,
    PackageName VARCHAR(100) NOT NULL,
    PackageDescription TEXT,
    PackagePrice DECIMAL(10, 2) NOT NULL
);

CREATE TABLE Car (
    PlateNumber VARCHAR(20) PRIMARY KEY,
    CarType VARCHAR(50) NOT NULL,
    CarSize VARCHAR(20) NOT NULL,
    DriverName VARCHAR(100) NOT NULL,
    PhoneNumber VARCHAR(15) NOT NULL
);

CREATE TABLE ServicePackage (
    RecordNumber INT PRIMARY KEY AUTO_INCREMENT,
    ServiceDate DATE NOT NULL,
    PlateNumber VARCHAR(20) NOT NULL,
    PackageNumber INT NOT NULL,
    FOREIGN KEY (PlateNumber) REFERENCES Car(PlateNumber) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (PackageNumber) REFERENCES Package(PackageNumber) ON DELETE CASCADE ON UPDATE CASCADE
);


CREATE TABLE Payment (
    PaymentNumber INT PRIMARY KEY AUTO_INCREMENT,
    AmountPaid DECIMAL(10, 2) NOT NULL,
    PaymentDate DATE NOT NULL,
    PlateNumber VARCHAR(20) NOT NULL,
    RecordNumber INT NOT NULL,
    FOREIGN KEY (PlateNumber) REFERENCES Car(PlateNumber) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (RecordNumber) REFERENCES ServicePackage(RecordNumber) ON DELETE CASCADE ON UPDATE CASCADE
);


INSERT INTO Package (PackageName, PackageDescription, PackagePrice) VALUES
('Basic wash', 'Exterior hand wash', 5000.00),
('Classic wash', 'Interior hand wash', 10000.00),
('Premium wash', 'Exterior and Interior hand wash', 20000.00);


CREATE TABLE User (
    UserID INT PRIMARY KEY AUTO_INCREMENT,
    Username VARCHAR(50) UNIQUE NOT NULL,
    Password VARCHAR(255) NOT NULL,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


INSERT INTO User (Username, Password) VALUES
('admin', 'password123');

-- END OF THE DATABASE --

