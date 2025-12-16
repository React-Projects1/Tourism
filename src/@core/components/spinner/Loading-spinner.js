import './spinner.css'
import logo from '@src/assets/images/base/text.svg'

// ** Custom Hooks
import { useSkin } from '@hooks/useSkin'

const ComponentSpinner = () => {
  const { skin } = useSkin()

  return (
    <div className='fallback-spinner app-loader rounded-3' style={{ backgroundColor: skin === "dark" ? '#283046' : '' }}>
      <img src={logo} style={{ width: '400px', height: '150px'}} />
      <span className="loader"></span>
    </div>
  )
}
export default ComponentSpinner