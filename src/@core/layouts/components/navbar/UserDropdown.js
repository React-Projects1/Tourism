// ** React Imports
import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

// ** Custom Components
import Avatar from '@components/avatar'

// ** Third Party Components
import { User, Power } from 'react-feather'

// ** Reactstrap Imports
import { UncontrolledDropdown, DropdownMenu, DropdownToggle, DropdownItem, Modal } from 'reactstrap'

// ** Default Avatar Image
import defaultAvatar from '@src/assets/images/base/avatar-blank.png'
import { useTranslation } from 'react-i18next'
import SuccessAlert from '../../../../views/components/handleStatusCode/success'
import ErrorAlert from '../../../../views/components/handleStatusCode/error'

// ** RTK Query Imports
import { authSlice, useLogoutMutation } from '../../../../redux/rtkQuery/auth'
import { dashboardSlice } from '../../../../redux/rtkQuery/dashboard'
import { useOverviewMutation } from '../../../../redux/rtkQuery/admin'
import { useDispatch } from 'react-redux'
import useHeaders from '@hooks/useHeaders'

const UserDropdown = () => {
  const headers = useHeaders()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const dispatch = useDispatch();

  // ** Overview Mutation
  const [getOverview, { data, isLoading, isError }] = useOverviewMutation();

  // ** User Avatar
  const userAvatar = defaultAvatar
  const [logout, { status, error }] = useLogoutMutation()
  const [showLogoutModal, setShowLogoutModal] = useState(false)

  // ** Handle Logout
  const handleLogout = async () => {
    setShowLogoutModal(true)
    try {
      await logout({ headers }).unwrap()

      localStorage.removeItem("token");
      localStorage.removeItem("refresh");
      localStorage.removeItem("userData");

      SuccessAlert({
        title: t('Success'),
        body: t("Logout done successfully"),
        position: 'top-right'
      })

      navigate('/login')

      setTimeout(() => {
        dispatch(authSlice.util.resetApiState())
        dispatch(dashboardSlice.util.resetApiState())
      }, 0)
      
    } catch (err) {
      ErrorAlert({
        title: t('Failed'),
        body: err?.data?.message || t("Something went wrong"),
        button: t("Done")
      })
    } finally {
      setShowLogoutModal(false)
    }
  }


  // ** Fetch Overview Data on mount
  useEffect(() => {
    const fetchOverview = async () => {
      try {
        await getOverview().unwrap()
      } catch (err) {
        console.error("Error fetching overview:", err)
      }
    }
    fetchOverview()
  }, [])

  return (
    <>
      <UncontrolledDropdown tag='li' className='dropdown-user nav-item'>
        <DropdownToggle href='/' tag='a' className='nav-link dropdown-user-link' onClick={e => e.preventDefault()}>
          <div className='user-nav d-sm-flex d-none'>
            <span className='fw-bold'>{data?.data.user?.name || t("User Name")}</span>
          </div>
          <Avatar img={data?.data.user?.avatar || userAvatar} imgHeight='40' imgWidth='40' status='online' />
        </DropdownToggle>
        <DropdownMenu end>
          <DropdownItem tag={Link} to={`/admins/profile`}>
            <User size={14} className='me-75' />
            <span className='align-middle'>{t('Profile')}</span>
          </DropdownItem>
          <DropdownItem divider />
          <DropdownItem className='w-100' onClick={handleLogout}>
            <Power size={14} className='me-75' />
            <span className='align-middle'>{t('Logout')}</span>
          </DropdownItem>
        </DropdownMenu>
      </UncontrolledDropdown>

      {/* Logout Modal */}
      <Modal isOpen={showLogoutModal} centered>
        <div className="p-4 text-center">
          <h1 style={{
            width: "100%",
            borderRadius: "5px",
            padding: "10px",
            borderRight: "10px solid #268457",
            borderLeft: "10px solid #268457"
          }}>{t('Please wait')}</h1>
          <h3 className="mt-2 mb-2">{t('Logging out in progress')}</h3>
          <div className="dots-loading">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <style>
            {`
              .dots-loading {
                display: flex;
                justify-content: center;
                align-items: center;
              }
              .dots-loading span {
                width: 10px;
                height: 10px;
                margin: 0 5px;
                background-color: #268457;
                border-radius: 50%;
                display: inline-block;
                animation: bounce 1.4s infinite ease-in-out both;
              }
              .dots-loading span:nth-child(1) { animation-delay: -0.32s; }
              .dots-loading span:nth-child(2) { animation-delay: -0.16s; }
              .dots-loading span:nth-child(3) { animation-delay: 0; }
              @keyframes bounce {
                0%, 80%, 100% { transform: scale(0); } 
                40% { transform: scale(1); }
              }
            `}
          </style>
        </div>
      </Modal>
    </>
  )
}

export default UserDropdown
