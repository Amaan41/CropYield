# CropForecast - Agricultural Intelligence Platform

## Overview

CropForecast is a web-based agricultural intelligence platform designed to provide crop yield predictions and agricultural insights for locations across the United States. The application features a dark agricultural theme and offers forecasting capabilities for major crops including corn, soybeans, rice, wheat, and cotton. The platform combines historical yield data with current agricultural metrics to deliver actionable insights for farmers and agricultural professionals.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Pure HTML/CSS/JavaScript**: The application uses vanilla web technologies without frameworks, providing a lightweight and fast user experience
- **Single Page Application (SPA)**: Dynamic content loading and state management handled through JavaScript DOM manipulation
- **Responsive Design**: CSS Grid and Flexbox layout systems ensure compatibility across devices
- **Dark Theme**: Custom CSS variables implement a cohesive dark agricultural theme with green, yellow, and orange accent colors

### User Interface Design
- **Location Selection Flow**: Two-step selection process (state → county) with dynamically populated dropdowns
- **Dashboard View**: Comprehensive display of agricultural metrics, crop selection, and yield forecasting results
- **Interactive Elements**: Crop selection buttons and navigation controls for seamless user experience

### Data Management
- **Client-Side Data Storage**: Static JavaScript objects contain:
  - County mappings for US states
  - Historical yield data for major crops (22 years of sample data)
  - Current agricultural metrics (NDVI, rainfall, temperature, soil moisture)
- **Mock Data Architecture**: Prototype uses sample data structures that can be easily replaced with real API endpoints

### Agricultural Intelligence Features
- **Multi-Crop Support**: Forecasting for corn, soybeans, rice, wheat, and cotton
- **Historical Trend Analysis**: 22-year historical yield data for trend visualization
- **Current Metrics Display**: Real-time agricultural indicators including:
  - NDVI (Normalized Difference Vegetation Index)
  - Rainfall measurements
  - Temperature data
  - Soil moisture levels

### Scalability Considerations
- **Modular JavaScript Architecture**: Separation of data, UI logic, and event handling
- **API-Ready Structure**: Data objects structured for easy integration with external agricultural APIs
- **State Management**: Simple but effective state tracking for location selection and dashboard display

## External Dependencies

### Frontend Dependencies
- **Google Fonts**: Inter font family for modern typography
- **CSS3**: Advanced styling features including CSS Grid, Flexbox, and custom properties
- **ES6+ JavaScript**: Modern JavaScript features for enhanced functionality

### Potential Future Integrations
- **Weather APIs**: For real-time meteorological data
- **USDA Agricultural APIs**: For official crop statistics and forecasting data
- **Satellite Imagery Services**: For NDVI and other remote sensing metrics
- **Geolocation Services**: For automatic location detection
- **Database Systems**: For storing user data and historical information

### Data Sources (Currently Mocked)
- **County Geographic Data**: US state and county mapping information
- **Historical Crop Yields**: Multi-year agricultural production data
- **Agricultural Metrics**: Environmental and farming condition indicators
- **Weather Data**: Temperature, rainfall, and climate information

The application is designed as a prototype with a clear path for integration with real agricultural data sources and APIs, making it suitable for development into a production-ready agricultural intelligence platform.