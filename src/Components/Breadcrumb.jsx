import { Link } from 'react-router-dom'

const Breadcrumb = ({title}) => {
  return (
    <div>
			<Link className='hover:text-emerald-700 font-semibold' to={'/'}>Home</Link> /
			<Link className='hover:text-emerald-700 font-semibold ml-1.5' to={'/products'}>Products</Link> /
			<span className='ml-1.5 font-semibold'>{title}</span>
		</div>
  )
}

export default Breadcrumb