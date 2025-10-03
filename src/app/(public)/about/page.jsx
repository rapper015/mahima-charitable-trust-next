'use client'

import H1 from '@/components/Typo/H1'
import { motion } from 'framer-motion'
import Image from 'next/image'

const MotionImage = motion(Image);


export default function AboutPage() {
  return (
    <div className="pt-24 max-w-7xl mx-auto px-4 text-gray-800 bg-white">
      {/* Section 1: About Our Pastor */}
      <div className="">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-start bg-gradient-to-b from-gray-100 to-white p-6 md:p-10 rounded-2xl"
        >
          {/* Image */}
          <div className="w-full md:w-1/2 rounded-2xl overflow-hidden mb-6 md:mb-0 md:order-2">
            <div className="w-full h-[28rem] md:h-[50rem] relative rounded-2xl shadow-lg overflow-hidden">
              <Image
                src="/mahima.jpg"
                alt="Pastor Mahima Linda"
                fill
                className="object-cover object-top rounded-2xl"
                priority
              />
            </div>
          </div>

          {/* Text */}
          <div className="w-full md:w-1/2 md:pr-10 text-center md:text-left">
            <H1 title={'About Our Trust'} />
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">
              Mahima Charitable Trust was established with a vision to serve the community and make a positive impact in the lives of people.
              Our trust is committed to various charitable activities and social welfare programs that benefit the community.
              <br /><br />
              <span className="block italic text-black">
                "The best way to find yourself is to lose yourself in the service of others."<br />
                - Mahatma Gandhi
              </span>
              <br /><br />
              This philosophy guides our work and mission. We believe that by serving others, we create a better society for everyone.
              <br /><br />
              Our trust focuses on education support, healthcare assistance, and various community development programs.
              We work closely with local communities to identify needs and provide meaningful assistance to those who need it most.
              Through our various initiatives, we aim to create lasting positive change in the lives of individuals and families.
              <span className='md:hidden block'>
                <br />
                <br />
                Our trust is known for its compassionate approach to community service and dedication to helping those in need.
                We believe in the power of collective action and community support to bring about positive change.
                <br /><br />
                Established with a clear vision, <strong>Mahima Charitable Trust</strong> continues to grow and expand its reach.
                Our trust is built on the foundation of service, compassion, and commitment to making a difference in the community.
                <br /><br />
                Pastor Mahima Linda is widely loved and respected not only by the Christian community but also by leaders of other religions
                because she lives a life of humility, grace, and integrity.
                She never criticizes or condemns others, but instead teaches that every human being needs to reconnect with their Creator.
                Her emphasis is always on living in the presence of God the Father, God the Son, and God the Holy Spirit moment by moment, day by day.
                <br /><br />
                Her life is a living testimony to the faithfulness of God, and her journey continues to inspire countless others
                to walk boldly through the doors God opens just as He promised her when she was only 15.
              </span>
            </p>
          </div>
        </motion.div>
      </div>

      <p className="md:p-10 md:block hidden text-base md:text-lg text-gray-700 leading-relaxed">Our trust is known for its compassionate approach to community service and dedication to helping those in need.
        We believe in the power of collective action and community support to bring about positive change.
        <br /><br />
        Established with a clear vision, <strong>Mahima Charitable Trust</strong> continues to grow and expand its reach.
        Our trust is built on the foundation of service, compassion, and commitment to making a difference in the community.
        <br /><br />
        Our trust is widely respected in the community for its transparent operations and genuine commitment to helping others.
        We work with people from all walks of life, regardless of their background or circumstances.
        Our approach is inclusive and focused on practical assistance that makes a real difference.
        <br /><br />
        The impact of our work continues to grow, and we are committed to expanding our reach
        to help even more people in need across our community and beyond.</p>

      {/* Section 2: Our Mission */}
      <div className="max-w-7xl mx-auto mt-32 space-y-8">
        <H1 title={'Our Mission'} />

        <div className="relative w-full h-96 md:h-96 rounded-2xl shadow-md overflow-hidden">
          <MotionImage
            src="/mission.webp"
            alt="Mission"
            fill
            className="object-cover rounded-2xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          />
        </div>

        <p className="text-gray-700 text-lg leading-relaxed text-center md:text-left">
          Our mission is to promote social justice, uphold human rights, and enhance community well-being by making tangible contributions that directly improve the lives of those most in need. We serve orphans, feed the hungry, and care for widows with compassion and dignity, providing hope, practical support, and opportunities for a better future. Helping the needy is not just about giving—it’s about empowering individuals, creating opportunities, and breaking the cycle of poverty for generations to come.
        </p>
      </div>

      {/* Section 3: Our Vision */}
      <div className="max-w-7xl mx-auto mt-32 space-y-8">
        <H1 title={'Our Vision'} />

        <div className="relative w-full h-72 md:h-96 rounded-2xl shadow-md overflow-hidden">
          <MotionImage
            src="/vision.webp"
            alt="Vision"
            fill
            className="object-cover rounded-2xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          />
        </div>

        <p className="text-gray-700 text-lg leading-relaxed text-center md:text-left">
          Our vision is a world where every person can live with dignity, have their basic needs met, and enjoy equal opportunities, free from poverty and hardship. We envision reaching out with compassionate hearts to nurture orphans, feed the hungry, and care for widows—bringing hope, restoring dignity, and creating opportunities that transform every life we touch.
        </p>
      </div>

      {/* Section 4: Meet the Team */}
      <div className="max-w-7xl mx-auto mt-32 space-y-8 mb-32">
        <H1 title={'Our Team'} />

        <div className="relative w-full h-72 md:h-96 rounded-2xl shadow-md overflow-hidden">
          <MotionImage
            src="https://images.pexels.com/photos/3184419/pexels-photo-3184419.jpeg"
            alt="Team"
            fill
            className="object-cover rounded-2xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          />
        </div>

        <p className="text-gray-700 text-lg leading-relaxed text-center md:text-left">
          Our dedicated team of pastors, ministers, and volunteers work together to serve the church with passion and humility. They are the hands and feet of Jesus in this ministry   from leading services to organizing outreach.
        </p>
      </div>
    </div>
  )
}
