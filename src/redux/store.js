// ** Redux Imports
import rootReducer from './rootReducer'
import { configureStore } from '@reduxjs/toolkit'
import { authSlice } from './rtkQuery/auth'
import { contactSlice } from './rtkQuery/statics-pages/contact'
import { faqSlice } from './rtkQuery/statics-pages/faq'
import { faqCategorySlice } from './rtkQuery/statics-pages/category'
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


const store = configureStore({
  reducer: rootReducer,
  middleware:(getDefaultMiddleware) => getDefaultMiddleware().concat(
        authSlice.middleware,
        adminSlice.middleware,
        contactSlice.middleware,
        faqSlice.middleware,
        menuSlice.middleware,
        servicesSlice.middleware,
        productsSlice.middleware,
        AccommodationUnitsSlice.middleware,
        toursSlice.middleware,
        dashboardSlice.middleware,
        albumSlice.middleware,
        notificationsSlice.middleware,
        systemSlice.middleware,
        faqCategorySlice.middleware,
        mediaSlice.middleware,
        customerService.middleware,
        bookingSlice.middleware,
        rateSlice.middleware,
        plansSlice.middleware,
    )
  })

export { store }
