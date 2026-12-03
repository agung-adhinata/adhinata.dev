---
title: 'Privacy Policy - Klocation App'
description: 'Lorem ipsum dolor sit amet'
pubDate: '2026-12-03'
---

Klocation is an Android app that uses your phone as an external GPS receiver. This policy explains how Klocation handles your data.

## Data Collection and Internet Access

Klocation does not collect, store on remote servers, or sell your personal data. The app does not request internet permission in Android. The app does not include analytics tools, crash reporting tools, or advertising SDKs.

## Data That Klocation Reads on Your Device

When you use the app, Klocation reads this data on your device:

- Location data: Klocation reads GPS and network coordinates, altitude, speed, bearing, accuracy, and timestamps.
- GNSS status: Klocation reads satellite counts, fix quality, and NMEA messages from your GPS hardware.
- Compass sensor data: Klocation reads device orientation from your rotation vector or geomagnetic sensor.
- Device capabilities: Klocation reads available location providers and supported GNSS features on your phone.
- Bluetooth state: Klocation handles connection requests from external devices that connect to your phone.

## How Klocation Uses and Shares Your Data

Klocation uses your location data and sensor data to show live status on your screen. When you start the location service, a foreground notification shows your live coordinates, altitude, accuracy, and GNSS count. This notification stays on your device.

When you start the BLE service or the SPP service, Klocation sends your location data over local Bluetooth. The app encodes your location data into standard NMEA-0183 sentences (GGA, RMC, and VTG). External devices that connect to your phone over BLE or SPP receive these sentences. When the BLE service is active, your phone advertises its Bluetooth device name and the GPS service UUID. You control the start and stop of these Bluetooth services.

## Android Permissions

Klocation requests these Android permissions for core features:

- Location (`ACCESS_FINE_LOCATION` and `ACCESS_COARSE_LOCATION`): These permissions let the app read GPS coordinates, network location, and GNSS data.
- Bluetooth (`BLUETOOTH_ADVERTISE`, `BLUETOOTH_CONNECT`, `BLUETOOTH`, and `BLUETOOTH_ADMIN`): These permissions let the app advertise the GPS service and connect to external Bluetooth devices.
- Notifications (`POST_NOTIFICATIONS`): This permission lets the app show the persistent notification for active foreground services.
- Foreground Services (`FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_LOCATION`, and `FOREGROUND_SERVICE_CONNECTED_DEVICE`): These permissions keep location and Bluetooth services active in the background.

## Data Storage, Security, and Retention

Klocation keeps your location coordinates and NMEA data in memory only while the services run. The app does not save your location history to disk or to a database. When you stop a service, Klocation clears the in-memory data for that service. Klocation stores your app settings locally on your phone with Android DataStore. These settings include your privacy policy acceptance, onboarding state, geolocation settings, and Bluetooth settings. If you enable Android system backup on your device, Android can include your local app settings in your system backup.

You can enable encrypted BLE connections in the app settings. If you enable this setting, connected BLE clients must support encrypted Bluetooth connections. If you disable this setting, nearby Bluetooth devices can read the advertised GPS service without BLE link encryption.

## How to Control or Delete Your Data

1. If you want to stop location tracking or Bluetooth sharing, tap Stop in the app or notification.
2. If you want to revoke app permissions, open Android settings and revoke the permissions for Klocation.
3. If you want to delete saved app settings, clear app storage in Android settings or uninstall Klocation.

## Privacy of Children

Klocation does not collect personal data from children or from adults.

## Changes to This Policy

When the app changes, we can update this Privacy Policy. If we update this policy, we will post the new version with a new effective date.

## Contact

You can send questions about this Privacy Policy to agung@adhinata.dev email.