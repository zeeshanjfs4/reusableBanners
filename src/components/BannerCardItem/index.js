// Write your code here.
const BannerCardItem = props => {
  const {bannerCardDetails} = props
  const {headerText, description, className} = bannerCardDetails
  return (
    <li className={`${className} banner-card-item`}>
      <div>
        <h1 className='headerText'>{headerText}</h1>
        <p className='description'>{description}</p>
        <button className='show-more-button' type='button'>
          Show More
        </button>
      </div>
    </li>
  )
}

export default BannerCardItem
