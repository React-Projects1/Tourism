// ** Navigation imports
import accommodationUnits from '../horizontal/AccommodationUnits'
import dashboards from '../horizontal/dashboards'
import menu from '../horizontal/menu'
import products from '../horizontal/products'
import services from '../horizontal/services'
import statics from '../horizontal/statics'
import tours from '../horizontal/tours'
import customerService from '../horizontal/customerService'
import booking from '../horizontal/booking'
import plans from '../horizontal/plans'

// ** Function to get navigation based on providerType
export const getNavigationByProviderType = (providerType) => {
  switch (providerType) {
    case 1:
      return [...dashboards, ...statics, ...accommodationUnits, ...booking, ...customerService, ...plans]
    case 2:
      return [...dashboards, ...statics, ...menu, ...services, ...customerService, ...plans]
    case 3:
    case 4:
      return [...dashboards, ...statics, ...tours, ...customerService, ...plans]
    case 5:
      return [...dashboards, ...statics, ...services, ...customerService, ...plans]
    case 6:
    case 7:
    case 8:
      return [...dashboards, ...statics, ...products, ...customerService, ...plans]
    default:
      return [...dashboards, ...statics, ...customerService, ...plans]
  }
}

export default []
