import { BANNER_IMAGE } from '../data'

export default function HeroCarousel() {
  return (
    <>
      <nav className="breadcrumb-container" aria-label="Breadcrumbs">
        <div className="container">
          <ol className="breadcrumb">
            <li><a href="/">Home</a></li>
            <li><a href="/banking">Banking</a></li>
            <li className="active" aria-current="page">Digital banking</li>
          </ol>
        </div>
      </nav>

      <h1 className="page-title">Digital banking</h1>

      <section className="banner">
        <div className="banner-inner">
          <div className="banner-image-container">
            <img src={BANNER_IMAGE} alt="" />
          </div>
          <div className="banner-content">
            <div className="banner-title">
              <h2>
                Secure, quick and<br />
                convenient access<br />
                <strong><em>to your accounts.</em></strong>
              </h2>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
