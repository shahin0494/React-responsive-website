import React from 'react'
import coffee1 from './assets/ct.png'
import coffee2 from './assets/ct2.jpeg'
import coffee3 from './assets/ct3.jpeg'
import coffee4 from './assets/ct4.png'
import coffee5 from './assets/ct5.png'

function LandinPage() {
    return (
        <>
            {/* part 1 */}
            <section id='part1' style={{ position: "relative", overflow: "hidden", fontFamily: 'Clash Display, sans-serif' }}>
                <div className='container-fluid'>
                    <div className='row align-items-center justify-content-center'>
                        <div className='col-12 col-md-6 d-flex flex-column justify-content-center ps-md-5 p-4 '>
                            <h2 className='fw-semibold'>INDIA <br />
                                RATNAGIRI <br />
                                ESTATE
                            </h2>
                            <hr /><br />
                            <h6>Almond | Honeycomb | Vanilla | Pear</h6> <br />
                            <p>Located in the rolling hills of Chikmagalur, Ratnagiri Estate is one of the premiere coffee estates producing specialty coffee in India. Within the gates of Ratnagiri, Ashok Patre strives to develop processing methods that exceed the expectations of coffees from India. With determination, Ashok works alongside two microbiologists to track fermentation metrics, which have yielded coffees that are exceedingly balanced and clean, reflected in this inaugural offering from India.
                                Learn more about the offering by clicking below</p> <br />
                            <button className='btn btn-dark rounded'>ORDER NOW</button>
                        </div>
                        <div className='col-md-6 col-12 d-flex justify-content-center p-4'>
                            <img className='rounded  img-fluid' style={{ width: '88%' }} src="https://media.istockphoto.com/id/115984431/photo/coffee.jpg?s=612x612&w=0&k=20&c=lhz8Vd5TRvGDsyhRRRV7A7bVKecAU7Ocss7cuqa38Hw=" alt="" />
                        </div>
                    </div>
                </div>
            </section>

            {/* part 2 */}
            <section style={{ position: "relative", overflow: "hidden", fontFamily: 'Clash Display, sans-serif', width: '100%', height: '40rem' }}>
                <div id="im2" style={{ position: "relative", display: "inline-block", width: '100%' }}>
                    <img
                        className=" img-fluid w-100"
                        style={{ height: "clamp(250px, 70vh, 600px)", objectFit: "cover" }}
                        src={coffee3}
                        alt=""
                    />
                    {/* Overlay Text */}
                    <div
                        style={{ position: "absolute", top: "50%", left: "34%", transform: "translate(-50%, -50%)", padding: "10px 20px", }}>
                        <h3
                            style={{
                                fontSize: "clamp(34px, 5vw, 80px)",
                                fontWeight: "600",
                                color: "rgb(200,180,121)"
                            }}
                            className="text-start mt-5"
                        >
                            Freshly Ground
                        </h3>
                        <p
                            style={{
                                fontSize: "clamp(14px, 2.5vw, 20px)",
                                fontWeight: "400",
                                color: "rgb(152, 144, 117)"
                            }}
                        >
                            Handpicked from lush estates, our coffee is freshly harvested with care. Each bean carries the natural richness of its origin, preserving its vibrant aroma and flavor. Roasted to perfection, it brings out a harmonious balance of taste and freshness. With every cup, you experience the true essence of farm-to-cup coffee.
                        </p>
                    </div>
                </div>
            </section>

            {/* part 3 */}
            <section style={{ backgroundColor: 'rgb(245, 231, 209)' }} >
                <div className='container-fluid'>
                    <div className='row align-items-center justify-content-center col-md-mt-0 mb-5 p-3 col-md-p-5'>
                        <div style={{ fontFamily: 'Clash Display, sans-serif' }} className='col-12 col-md-3 me-5 '>
                            <h4 style={{ fontFamily: 'Clash Display, sans-serif', fontWeight: '300', fontSize: '45px', marginLeft: "clamp(10px, -2vw, -10px)" }}>BEST - SELLING <br />
                                SUBSCRIPTIONS</h4>
                                <hr />
                                  <h6
                                style={{
                                    fontFamily: 'Clash Display, sans-serif',
                                    fontWeight: '300',
                                    fontSize: '20px',
                                    marginLeft: "clamp(10px, -2vw, -10px)"
                                }}
                                className='mb-3'
                            >Subscribe & Save: The Nøir Way..</h6>
                            <hr />
                            <button style={{ marginLeft: "clamp(10px, -2vw, -10px)" , fontWeight:'300' , backgroundColor:'rgba(87, 87, 87, 0.99)' , color:"rgb(245,231,209)" }} className='btn btn-dark rounded col-md-mb-0 mb-5 ' >SHOP SUBSCRIPTION</button>
                        </div>
                        <div style={{ backgroundColor: 'rgb(255, 242, 223)', height: '23rem', width: '330px', fontFamily: 'Clash Display, sans-serif' }} className='col-12 col-md-3 mb-2 rounded me-2  d-flex flex-column'>
                            <img style={{ width: '80%' }} className='rounded mt-2' src={coffee1} alt="" />
                            <h6 className='mt-2'>INSTANT COFFEE VARIETY PACK</h6>
                            <h4 className='text-start'>$18.00</h4>
                        </div>
                        <div style={{ backgroundColor: 'rgb(255, 242, 223)', height: '23rem', width: '330px', fontFamily: 'Clash Display, sans-serif' }} className='col-12 col-md-3 mb-2 rounded me-2  d-flex flex-column'>
                            <img style={{ width: '80%' }} className='rounded mt-2' src={coffee1} alt="" />
                            <h6 className='mt-2'>INSTANT COFFEE VARIETY PACK</h6>
                            <h4 className='text-start'>$29.90</h4>
                        </div>
                        <div style={{ backgroundColor: 'rgb(255, 242, 223)', height: '23rem', width: '330px', fontFamily: 'Clash Display, sans-serif' }} className='col-12 col-md-3 mb-2 rounded me-2  d-flex flex-column'>
                            <img style={{ width: '80%' }} className='rounded mt-2' src={coffee1} alt="" />
                            <h6 className='mt-2'>INSTANT COFFEE VARIETY PACK</h6>
                            <h4 className='text-start'>$45.50</h4>
                        </div>
                    </div>
                </div>
            </section>
            <hr />
            {/* part 3 - 1 */}

                 <section id='part1' style={{ position: "relative", overflow: "hidden", fontFamily: 'Clash Display, sans-serif', backgroundColor:'rgb(245,231,209)' ,color: '"rgba(0, 0, 0, 0.99)"' }}>
                <div className='container-fluid'>
                    <div className='row align-items-center justify-content-center'>
                        <div className='col-12 col-md-6 flex-column justify-content-center  ps-md-5 p-4 '>
                            <h2  style={{ fontSize: '60px', fontWeight: '300', color: "rgba(87, 87, 87, 0.99)" }}>Take the Coffee Quiz</h2> <hr className='w-75' />
                            <p  style={{ fontSize: '20px', fontWeight: '300', color: "rgba(63, 63, 63, 0.99)" }}>Your favorite coffee is just a few clicks away </p>
                            <button style={{fontWeight:'300' , backgroundColor:'rgba(87, 87, 87, 0.99)' , color:"rgb(245,231,209)"}} className='btn  rounded'>FIND YOUR MATCH</button>
                        </div>
                        <div className='col-md-6 col-12 d-flex justify-content-center p-4'>
                            <img className='rounded  img-fluid' style={{ width: '100%' }} src={coffee5} alt="" />
                        </div>
                    </div>
                </div>
            </section>
            <hr />

            {/* part 3 - 2 */}
            <section style={{ backgroundColor: 'rgb(245, 231, 209)' }}  >
                <div className='container-fluid'>
                    <div className='row align-items-center justify-content-center mt-5 col-md-mt-0 mb-5 p-3 col-md-p-5'>
                        <div style={{ fontFamily: 'Clash Display, sans-serif' }} className='col-12 col-md-3 me-5'>
                            <h4
                                style={{
                                    fontFamily: 'Clash Display, sans-serif',
                                    fontWeight: '300',
                                    fontSize: '45px',
                                    marginLeft: "clamp(10px, -2vw, -10px)"
                                }}
                                    className='mb-3'
                            >CAFE QUALITY IN AN INSTANT</h4>
                            <hr />
                            <h6
                                style={{
                                    fontFamily: 'Clash Display, sans-serif',
                                    fontWeight: '300',
                                    fontSize: '20px',
                                    marginLeft: "clamp(10px, -2vw, -10px)",
                                    color:'rgb(68, 58, 48)'
                                }}
                                className='mb-3'
                            >Create iced or hot drinks effortlessly, no matter where your journey takes you.</h6>
                            <hr />
                            <button style={{ marginLeft: "clamp(10px, -2vw, -40px)" , fontWeight:'300' , backgroundColor:'rgba(87, 87, 87, 0.99)' , color:"rgb(245,231,209)" }} className='btn btn-dark rounded col-md-mb-0 mb-5 '>SHOP SUBSCRIPTION</button>
                        </div>
                        <div style={{ backgroundColor: 'rgb(255, 242, 223)', height: '22rem', width: '330px', fontFamily: 'Clash Display, sans-serif' }} className='col-12 col-md-3 rounded mb-2 me-2 d-flex flex-column box-shadow'>
                            <img style={{ width: '80%' }} className='rounded mt-2 ' src={coffee4} alt="" />
                            <h6 className='mt-2'>INSTANT COFFEE VARIETY PACK</h6>
                            <h4 className='text-start'>$18.00</h4>
                        </div>
                        <div style={{ backgroundColor: 'rgb(255, 242, 223)', height: '22rem', width: '330px', fontFamily: 'Clash Display, sans-serif' }} className='col-12 col-md-3 mb-2 rounded me-2  d-flex flex-column'>
                            <img style={{ width: '80%' }} className='rounded mt-2' src={coffee4} alt="" />
                            <h6 className='mt-2'>INSTANT COFFEE VARIETY PACK</h6>
                            <h4 className='text-start'>$29.90</h4>
                        </div>
                        <div style={{ backgroundColor: 'rgb(255, 242, 223)', height: '22rem', width: '330px', fontFamily: 'Clash Display, sans-serif' }} className='col-12 col-md-3 mb-2 me-2 rounded  d-flex flex-column'>
                            <img style={{ width: '80%' }} className='rounded mt-2' src={coffee4} alt="" />
                            <h6 className='mt-2'>INSTANT COFFEE VARIETY PACK</h6>
                            <h4 className='text-start'>$45.50</h4>
                        </div>
                    </div>
                </div>
            </section>

            

            {/* part 4 */}

            <section style={{ position: "relative", overflow: "hidden", fontFamily: 'Clash Display, sans-serif', height: '30rem' }}>
                <div id="im2" style={{ position: "relative", display: "inline-block", width: '100%' }}>
                    <div style={{ position: "relative" }}>
                        <img
                            className="img-fluid w-100"
                            style={{ height: "clamp(250px, 50vh, 600px)", objectFit: "cover" }}
                            src="https://static.vecteezy.com/system/resources/thumbnails/045/659/899/small_2x/a-close-up-of-a-person-holding-a-cup-of-matcha-tea-in-their-hands-photo.jpeg"
                            alt=""
                        />
                        <div
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "100%",
                                backgroundColor: "rgba(0, 0, 0, 0.6)"
                            }}
                        />
                    </div>
                    {/* Overlay Text */}
                    <div
                        style={{ position: "absolute", top: "50%", left: '34%', transform: "translate(-50%, -50%)", color: "white", padding: "10px 20px", textAlign: "start", color: "rgba(132, 169, 122, 0.99)" }}>
                        <h4 style={{ fontSize: 'clamp(20px, 5vw, 25px)', fontWeight: '400', color: 'rgb(131, 101, 84)' }} className='mt-5'>Experience  our </h4>
                        <h1 style={{ fontSize: 'clamp(39px, 5vw, 90px)', fontWeight: '600' }} >Nøir MATCHA</h1>
                        <p style={{ fontSize: 'clamp(10px, 2.5vw, 20px)', fontWeight: '400' }}>
                            Indulge in the rich, smooth taste of Onyx Coffee Lab’s Matcha Latte Powder, made with premium organic Kagoshima matcha from Japan’s renowned tea-growing regions. This carefully crafted blend features a sweet, vanilla-forward flavor with delicate floral silkiness, complemented by the umami and herbal notes of high-quality matcha
                        </p>
                    </div>
                </div>
            </section>

            {/* part 5 */}

            <section id='part1' style={{ position: "relative", overflow: "hidden", fontFamily: 'Clash Display, sans-serif', backgroundColor: 'rgb(23, 23, 23)', color: '"rgba(255, 0, 0, 0.99)"' }}>
                <div className='container-fluid'>
                    <div className='row align-items-center justify-content-center'>
                        <div className='col-12 col-md-6 d-flex flex-column justify-content-center ps-md-5 p-4 '>
                            <h2 style={{ fontSize: '60px', fontWeight: '600', color: "rgba(164, 164, 164, 0.99)" }}>COME VISIT US </h2><hr className='text-danger' />
                            <p style={{ fontSize: '20px', fontWeight: '300', color: "rgba(176, 176, 176, 0.99)" }}>Our community is at the heart of what we do. You can learn more about each of our unique cafes all across Northwest Arkansas as well as our restaurant in Johnson. See cafe hours, explore the menu, and make plans to come see us any day of the week!</p> <br />
                        </div>
                        <div className='col-md-6 col-12 d-flex justify-content-center p-4'>
                            <img className='rounded  img-fluid' style={{ width: '88%' }} src="https://coffee.ie/cdn/shop/articles/Bristot_Image_5b677941-40b4-47af-b59e-1854bf3e4981.jpg?crop=center&height=1200&v=1614005800&width=1200" alt="" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default LandinPage