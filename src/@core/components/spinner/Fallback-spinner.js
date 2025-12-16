import './spinner.css'

// ** Custom Hooks
import { useSkin } from '@hooks/useSkin'

const PagesSpinner = () => {
  const { skin } = useSkin()

  return (
    <div className='fallback-spinner app-loader rounded-3' style={{ backgroundColor: skin === "dark" ? '#283046' : '' }}>
      <span className="loader"></span>
    </div>
  )
}
export default PagesSpinner