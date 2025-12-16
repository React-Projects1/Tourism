// ** Third Party Components
import { ChevronDown } from 'react-feather'
import { useTranslation } from 'react-i18next'

// ** Reactstrap Imports
import { UncontrolledDropdown, DropdownMenu, DropdownItem, DropdownToggle } from 'reactstrap'
import { useChangeLangMutation } from '../../../../redux/rtkQuery/system'

const IntlDropdown = () => {
  const { t, i18n } = useTranslation()
  const [changeLang] = useChangeLangMutation()

  const currentLang = i18n.language.split('-')[0]

  const langObj = {
    en: t('English'),
    ar: t('Arabic')
  }

  const handleLangUpdate = async (e, lang) => {
    e.preventDefault()
    try {
      i18n.changeLanguage(lang)
      await changeLang(lang).unwrap()
      console.log("Language updated successfully!")
    } catch (error) {
      console.error("Error updating language:", error)
    }
  }

  return (
    <UncontrolledDropdown tag="li" className="d-flex align-items-center justify-content-center nav-item">
      <DropdownToggle tag="a" className="nav-link" onClick={(e) => e.preventDefault()}>
        <ChevronDown size={20} style={{ color: '#268457' }} />
        <span className="selected-language ms-50" style={{ color: '#268457' }}>
          {langObj[currentLang]}
        </span>
      </DropdownToggle>

      <DropdownMenu className="mt-0" end>
        {currentLang === 'ar' && (
          <DropdownItem href="/" tag="a" onClick={(e) => handleLangUpdate(e, 'en')}>
            <span>{t('English')}</span>
          </DropdownItem>
        )}
        {currentLang === 'en' && (
          <DropdownItem href="/" tag="a" onClick={(e) => handleLangUpdate(e, 'ar')}>
            <span>{t('Arabic')}</span>
          </DropdownItem>
        )}
      </DropdownMenu>
    </UncontrolledDropdown>
  )
}

export default IntlDropdown
