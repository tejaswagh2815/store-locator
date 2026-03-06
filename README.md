# Store Locator

A modern, interactive store locator application built with Next.js, React, and Leaflet. This application allows users to view, filter, and manage store locations on an interactive map.

## Features

### 🗺️ Interactive Map
- **Leaflet-powered map** with OpenStreetMap tiles
- **Color-coded markers** for different store types:
  - 🔵 Flagship stores (Blue)
  - 🟣 Franchise stores (Purple)
  - 🟢 Service centers (Green)
- **Service area visualization** with GeoJSON polygons
- **Smooth animations** and map interactions

### 📋 Store Management
- **Add new stores** with name, type, and coordinates
- **Click-to-set coordinates** - click on the map to automatically fill latitude/longitude
- **Form validation** with real-time error feedback
- **Store selection** - click markers or list items to select stores
- **Auto-pan to selected stores** with smooth animation

### 🔍 Filtering & Search
- **Filter by store type** with checkboxes
- **Real-time filtering** - markers update instantly
- **Store counts** displayed for each filter option
- **Visual feedback** for active filters

### 🎨 Modern UI/UX
- **Responsive design** with Tailwind CSS
- **Clean, professional interface**
- **Smooth transitions and animations**
- **Accessible design** with proper contrast and focus states

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd store-locator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Usage

### Adding a Store
1. Fill in the store name and select a type (Flagship, Franchise, or Service)
2. **Option 1**: Manually enter latitude and longitude coordinates
3. **Option 2**: Click "Set coordinates from map" and click anywhere on the map
4. Click "Add Store" to save

### Filtering Stores
- Use the checkboxes in the sidebar to show/hide different store types
- The map will update in real-time to show only filtered stores
- Store counts are displayed next to each filter option

### Selecting Stores
- Click on any store marker on the map to select it
- Click on any store in the sidebar list to select it
- Selected stores are highlighted in red on the map and blue in the list
- The map will automatically pan to selected stores

### Viewing Service Areas
- Service coverage areas are displayed as green dashed polygons on the map
- Hover over areas to see popup information

## Technical Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Maps**: Leaflet with React-Leaflet
- **State Management**: Zustand
- **Icons**: Leaflet default markers (custom styled)

## Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Map/
│   │   ├── MapView.tsx
│   │   ├── StoreMarkers.tsx
│   │   └── ServiceArea.tsx
│   └── Sidebar/
│       ├── AddStoreForm.tsx
│       ├── Filters.tsx
│       └── StoreList.tsx
├── data/
│   ├── coverage.ts
│   └── stores.ts
├── store/
│   └── useStore.ts
└── types/
    └── store.ts
```

## Features Implemented

✅ Interactive map with Leaflet
✅ Store markers with custom styling
✅ Store filtering by type
✅ Add new stores with form validation
✅ Map click to set coordinates
✅ Store selection synchronization (map ↔ list)
✅ Service area visualization
✅ Responsive design
✅ Real-time updates
✅ Professional UI/UX

## Future Enhancements

- [ ] Search stores by name/location
- [ ] Store details modal with more information
- [ ] Route planning between stores
- [ ] Store clustering for dense areas
- [ ] Offline map support
- [ ] Export store data
- [ ] Admin panel for store management

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
