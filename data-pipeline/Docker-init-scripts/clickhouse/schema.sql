--- Create the database

CREATE DATABASE APARTMENTS;

USE APARTMENTS;

--- The main table that receive the data in the real time

CREATE TABLE apartments (
    id String,    
    surface double,
	rooms_number UInt8,                                                       
    pieces_number UInt8,                                              
    bathrooms_number UInt8,                   
    apartment_status LowCardinality(String),  
    age_range LowCardinality(String),         
    city LowCardinality(String),              
    price double,                             
    received_date Date,                       
    general_feature LowCardinality(String)    
)
ENGINE = MergeTree()
PARTITION BY toYYYYMM(received_date)          
ORDER BY (id, general_feature, city, apartment_status)
SETTINGS index_granularity = 8192;



--- apartments_mtView matrialized View for analyse apartments faster and efficiency

CREATE MATERIALIZED VIEW apartments_mtView
ENGINE = MergeTree()
PARTITION BY toYYYYMM(received_date)
ORDER BY (id, city, apartment_status)
SETTINGS index_granularity = 8192
AS
SELECT DISTINCT
    id,
    surface,
    rooms_number,
    pieces_number,
    bathrooms_number,
    apartment_status,
    age_range,
    city,
    price,
    received_date
FROM apartments
GROUP BY
    id,
    surface,
    rooms_number,
    pieces_number,
    bathrooms_number,
    apartment_status,
    age_range,
    city,
    price,
    received_date;






--- features_city_count matrialized View to analyze the feature with cities

CREATE MATERIALIZED VIEW features_city_count 
ENGINE = SummingMergeTree()
ORDER BY (city, general_feature)
SETTINGS index_granularity = 8192
AS 
SELECT
    city,
    general_feature,
    count() AS count
FROM apartments
GROUP BY
    city,
    general_feature;

	
OPTIMIZE TABLE  features_city_count FINAL;
