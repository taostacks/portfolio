import './testimonial.css'


import AVA1 from "../../assets/images/dreamsclues.jpeg"
import AVA2 from "../../assets/images/wizick.jpeg"
import AVA3 from "../../assets/images/sevenskies.jpeg"
import AVA4 from "../../assets/images/edubbey-icon.png"


// core version + pagination modules:
import { Pagination } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';


// import Swiper and modules styles
import 'swiper/css';
import 'swiper/css/pagination';



// const data = [
//   {
//     id: 1,
//     image: AVA1,
//     name: "Dreams Clues Gifting Company",
//     review: " He's a very reliable person to work with, and very Intelligent and resourceful"
//   },
//   {
//     id: 2,
//     image: AVA2,
//     name: "Wizick Legal Company",
//     review: "He's very considerate, and very prompt with response and delivers earlier than expected"
//   },
//   {
//     id: 3,
//     image: AVA3,
//     name: "Sevenskies International",
//     review: "Wow, a personality that meets and exceeded our expectations, little nervous but don't judge a book by it's cover, He's brilliant"
//   },
//   {
//     id: 4,
//     image: AVA4,
//     name: "Edubbey Dynamic Solutions Ltd.",
//     review: "He's a genius with innate ability, tell him what you want and he will deliver, Highly resourceful and recommended"
//   }

// ]

const data = [
  {
    id: 1,
    image: AVA1,
    name: "Dreams Clues Gifting Company",
    review:
      "Working with him has been a great experience. He's reliable, intelligent, and always willing to find solutions. You can count on him to get things done."
  },
  {
    id: 2,
    image: AVA2,
    name: "Wizick Legal Company",
    review:
      "He's thoughtful, easy to work with, and always quick to respond. What we appreciate most is his commitment to delivering quality work, often ahead of schedule."
  },
  {
    id: 3,
    image: AVA3,
    name: "Sevenskies International",
    review:
      "He exceeded our expectations! He may come across as quiet at first, but his work speaks volumes. He's brilliant, resourceful, and genuinely good at what he does."
  },
  {
    id: 4,
    image: AVA4,
    name: "Edubbey Dynamic Solutions Ltd.",
    review:
      "He's incredibly resourceful. Give him an idea of what you need, and he'll find a way to bring it to life. His problem-solving ability and dedication make him someone we'd happily recommend."
  }
];


const Testimonial = () => {
  return (
    <section id="testimonials">
      <h5>Review from clients</h5>
      <h2>Testimonials</h2>

      <Swiper className="container testimonials__container"
        // install Swiper modules
        modules={[Pagination]}
        spaceBetween={40}
        slidesPerView={1}
        // navigation
        pagination={{ clickable: true }}
        onSwiper={(swiper) => console.log(swiper)}
        onSlideChange={() => console.log('slide change')}
      >
        {
          data.map(({ id, image, name, review }) => {
            return (
              <SwiperSlide key={id} className="testimonial">
                <div className="client__avatar">
                  <img src={image} alt={name} />
                </div>
                <h5>{name}</h5>
                <small className="client__review">{review}</small>
              </SwiperSlide>
            )
          })
        }
      </Swiper>
    </section>
  )
}
// const Testimonial = () => {
//   return (
// 	<section id="testimonials">
//     <h5>Review from clients</h5>
//     <h2>Testimonials</h2>

//     <div className="container testimonials__container">
//       <article className="testimonial">
//         <div className="client__avatar">
//           <img src={AVA1} alt="avatar one" />
//         </div>
//         <h5>Muhammad Sabahuzzaman</h5>
//         <small className="client__review">
//             Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
//             Similique placeat quas, debitis distinctio natus at itaque, 
//             quae omnis, doloribus nihil eaque soluta! Perspiciatis ipsam 
//             sit repellat voluptatem officia. Consequuntur, aut!
//         </small>
//       </article>
//       <article className="testimonial">
//         <div className="client__avatar">
//           <img src={AVA1} alt="avatar one" />
//         </div>
//         <h5>Muhammad Sabahuzzaman</h5>
//         <small className="client__review">
//             Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
//             Similique placeat quas, debitis distinctio natus at itaque, 
//             quae omnis, doloribus nihil eaque soluta! Perspiciatis ipsam 
//             sit repellat voluptatem officia. Consequuntur, aut!
//         </small>
//       </article>
//       <article className="testimonial">
//         <div className="client__avatar">
//           <img src={AVA1} alt="avatar one" />
//         </div>
//         <h5>Muhammad Sabahuzzaman</h5>
//         <small className="client__review">
//             Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
//             Similique placeat quas, debitis distinctio natus at itaque, 
//             quae omnis, doloribus nihil eaque soluta! Perspiciatis ipsam 
//             sit repellat voluptatem officia. Consequuntur, aut!
//         </small>
//       </article>
//       <article className="testimonial">
//         <div className="client__avatar">
//           <img src={AVA1} alt="avatar one" />
//         </div>
//         <h5>Muhammad Sabahuzzaman</h5>
//         <small className="client__review">
//             Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
//             Similique placeat quas, debitis distinctio natus at itaque, 
//             quae omnis, doloribus nihil eaque soluta! Perspiciatis ipsam 
//             sit repellat voluptatem officia. Consequuntur, aut!
//         </small>
//       </article>
//     </div>
//   </section>
//   )
// }

export default Testimonial