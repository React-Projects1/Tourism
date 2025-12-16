// ** Reducers Imports
import navbar from './navbar'
import layout from './layout'
import auth from './authentication'

// ** RTK Imports
import { authSlice } from './rtkQuery/auth'
import { contactSlice } from './rtkQuery/statics-pages/contact'
import { faqCategorySlice } from './rtkQuery/statics-pages/category'
import { faqSlice } from './rtkQuery/statics-pages/faq'
import { mediaSlice } from './rtkQuery/media'
import { adminSlice } from './rtkQuery/admin'
import { menuSlice } from './rtkQuery/menu'
import { AccommodationUnitsSlice } from './rtkQuery/AccommodationUnits'
import { servicesSlice } from './rtkQuery/services'
import { productsSlice } from './rtkQuery/products'
import { toursSlice } from './rtkQuery/tours'
import { systemSlice } from './rtkQuery/system'
import { notificationsSlice } from './rtkQuery/notifications'
import { dashboardSlice } from './rtkQuery/dashboard'
import { albumSlice } from './rtkQuery/album'
import { customerService } from './rtkQuery/customerService'
import { bookingSlice } from './rtkQuery/booking'
import { rateSlice } from './rtkQuery/rate'
import { plansSlice } from './rtkQuery/Plans'

const rootReducer = {
  [authSlice.reducerPath]:authSlice.reducer,
  [contactSlice.reducerPath]:contactSlice.reducer,
  [faqSlice.reducerPath]:faqSlice.reducer,
  [faqCategorySlice.reducerPath]:faqCategorySlice.reducer,
  [mediaSlice.reducerPath]:mediaSlice.reducer,
  [notificationsSlice.reducerPath]:notificationsSlice.reducer,
  [adminSlice.reducerPath]:adminSlice.reducer,
  [menuSlice.reducerPath]:menuSlice.reducer,
  [servicesSlice.reducerPath]:servicesSlice.reducer,
  [productsSlice.reducerPath]:productsSlice.reducer,
  [AccommodationUnitsSlice.reducerPath]:AccommodationUnitsSlice.reducer,
  [toursSlice.reducerPath]:toursSlice.reducer,
  [systemSlice.reducerPath]:systemSlice.reducer,
  [dashboardSlice.reducerPath]:dashboardSlice.reducer,
  [albumSlice.reducerPath]:albumSlice.reducer,
  [customerService.reducerPath]:customerService.reducer,
  [bookingSlice.reducerPath]:bookingSlice.reducer,
  [rateSlice.reducerPath]:rateSlice.reducer,
  [plansSlice.reducerPath]:plansSlice.reducer,

  auth,
  navbar,
  layout
}

export default rootReducer