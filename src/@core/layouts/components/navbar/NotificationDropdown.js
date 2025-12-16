// ** React Imports
import { Fragment, useState } from 'react'

// ** Third Party Components
import classnames from 'classnames'
import PerfectScrollbar from 'react-perfect-scrollbar'
import { Bell, X, Check, AlertTriangle } from 'react-feather'
import Avatar from '@components/avatar'

// ** Reactstrap Imports
import { Button, Badge, DropdownMenu, DropdownItem, DropdownToggle, UncontrolledDropdown } from 'reactstrap'

// ** Redux Query Hook
import { useGetNotifQuery } from '../../../../redux/rtkQuery/notifications'
import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const NotificationDropdown = () => {
  const { t } = useTranslation()

  const [dropdownOpen, setDropdownOpen] = useState(false)
  const toggleDropdown = () => setDropdownOpen(prev => !prev)
  const closeDropdown = () => setDropdownOpen(false)

  // ** Fetch Notifications
  const { data: notifications, isLoading } = useGetNotifQuery({ per_page: 10 })

  const notificationsData = notifications?.data || []

  const unreadNotifications = notificationsData.filter(n => !n.is_read)

  const unreadCount = unreadNotifications.length

  // ** Render Notifications
  const renderNotificationItems = () => {
    if (isLoading) {
      return <li className="text-center p-2">{t('Loading...')}</li>
    }

    if (unreadNotifications.length === 0) {
      return <li className="text-center p-2">{t('No new notifications')}</li>
    }

    return (
      <PerfectScrollbar
        component='li'
        className='media-list scrollable-container'
        options={{ wheelPropagation: false }}
      >
        {unreadNotifications.map((item) => (
          <a key={item.id} className='d-flex' href='/' onClick={e => { e.preventDefault(); closeDropdown(); }}>
            <div className='list-item d-flex align-items-start'>
              <div className='me-1'>
                <Avatar
                  {...(item.type === 'account'
                    ? { icon: <Bell size={14} />, color: 'light-primary' }
                    : item.type === 'error'
                      ? { icon: <X size={14} />, color: 'light-danger' }
                      : item.type === 'success'
                        ? { icon: <Check size={14} />, color: 'light-success' }
                        : item.type === 'warning'
                          ? { icon: <AlertTriangle size={14} />, color: 'light-warning' }
                          : { content: item.title?.[0], color: 'light-primary' }
                  )}
                />
              </div>
              <div className='list-item-body flex-grow-1'>
                <p className='media-heading mb-0'>
                  <span className='fw-bolder'>{item.title}</span>
                </p>
                <small className='notification-text'>{item.date}</small>
              </div>
            </div>
          </a>
        ))}
      </PerfectScrollbar>
    )
  }

  const handleReadAllClick = () => {
    closeDropdown()
  }

  return (
    <UncontrolledDropdown
      tag='li'
      className='dropdown-notification nav-item me-25'
      isOpen={dropdownOpen}
      toggle={toggleDropdown}
    >
      <DropdownToggle tag='a' className='nav-link' href='/' onClick={e => e.preventDefault()}>
        <Bell size={21} />
        {unreadCount > 0 && (
          <Badge pill color='danger' className='badge-up'>
            {unreadCount}
          </Badge>
        )}
      </DropdownToggle>

      <DropdownMenu end tag='ul' className='dropdown-menu-media mt-0'>
        <li className='dropdown-menu-header'>
          <DropdownItem className='d-flex' tag='div' header>
            <h4 className='notification-title mb-0 me-auto'>{t('Notifications')}</h4>
            {unreadCount > 0 && (
              <Badge tag='div' color='light-primary' pill>
                {unreadCount} {t('New')}
              </Badge>
            )}
          </DropdownItem>
        </li>

        {renderNotificationItems()}

        <li className='dropdown-menu-footer'>
          <NavLink to='/notifications' className='text-white' onClick={handleReadAllClick}>
            <Button color='primary' block>
              {t('All Notifications')}
            </Button>
          </NavLink>
        </li>
      </DropdownMenu>
    </UncontrolledDropdown>
  )
}

export default NotificationDropdown
