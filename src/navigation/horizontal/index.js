// ** Navigation imports
import accommodationUnits from './AccommodationUnits'
import dashboards from './dashboards'
import menu from './menu'
import statics from './statics'
import services from './services'
import products from './products'
import tours from './tours'
import customerService from './customerService'
import booking from './booking'
import plans from './plans'

// ** Merge & Export
export default [...dashboards, ...statics, ...menu, ...accommodationUnits, ...services, ...products, ...tours, ...customerService, ...booking, ...plans]
