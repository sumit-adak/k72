import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { useRef, useEffect } from 'react'

const Agence = () => {

  gsap.registerPlugin(ScrollTrigger)

  const imageDivRef = useRef(null)
  const imageRef = useRef(null)
  const page1Ref = useRef(null)
  const page2Ref = useRef(null)
  const expertiseRef = useRef(null)
  const valuesRef = useRef(null)
  const teamRef = useRef(null)
  const contactSectionRef = useRef(null)

  const imageArray = [
    'https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg',
  ]

  const expertise = ['Stratégie', 'Publicité', 'Branding', 'Design', 'Contenu']

  const teamMembers = [
    { name: 'Carl Godbout', role: 'Directeur principal', img: 'https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg' },
    { name: 'Pierre-Luc Paiement', role: 'VPP et directeur général', img: 'https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg' },
    { name: 'Camille Brière', role: 'Conceptrice-rédactrice', img: 'https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg' },
    { name: 'Stéphanie Brunelle', role: 'Conseillère principale', img: 'https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg' },
    { name: 'Mélanie Laviolette', role: 'Directrice artistique', img: 'https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg' },
    { name: 'Michèle Riendeau', role: 'Directrice de la stratégie', img: 'https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg' },
    { name: 'Meggie Lavoie', role: 'Directrice conseil', img: 'https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg' },
    { name: 'Alex Sauvageau', role: 'Directeur artistique', img: 'https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg' },
    { name: 'Philippe Perreault', role: 'Conseiller', img: 'https://k72.ca/uploads/teamMembers/OKA_480x640-480x640.jpg' },
    { name: 'Béatrice Roussin', role: 'Stratège', img: 'https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg' },
    { name: 'Lou Gravel-Jean', role: 'Conseiller', img: 'https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg' },
    { name: 'Olivier Roeyaerts', role: 'Planificateur stratégique principal', img: 'https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg' },
    { name: 'Véronique Demers', role: 'Conseillère principale', img: 'https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg' },
    { name: 'Maëlle Jacot-Descombes', role: 'Opérations et développement des affaires', img: 'https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg' },
  ]

  useGSAP(function () {

    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        // markers: true,
        start: 'top 28%',
        end: 'top -70%',
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: 'transform',
        scrub: 1, // smooth scrubbing with 1s easing
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (elem) => {
          let imageIndex;
          if (elem.progress < 1) {
            imageIndex = Math.floor(elem.progress * imageArray.length)
          } else {
            imageIndex = imageArray.length - 1
          }
          imageRef.current.src = imageArray[imageIndex]
        }
      }
    })

    // Animate page1 heading on load
    gsap.from('.agence-title', {
      opacity: 0,
      y: 50,
      duration: 0.8,
      delay: 0.2
    })

    gsap.from('.agence-description', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      delay: 0.4,
      scrollTrigger: {
        trigger: '.agence-description',
        start: 'top 80%'
      }
    })

    // Animate expertise section
    gsap.from('.expertise-title', {
      opacity: 0,
      x: -50,
      duration: 0.8,
      scrollTrigger: {
        trigger: expertiseRef.current,
        start: 'top 70%'
      }
    })

    gsap.from('.expertise-item', {
      opacity: 0,
      y: 20,
      stagger: 0.1,
      duration: 0.6,
      scrollTrigger: {
        trigger: expertiseRef.current,
        start: 'top 70%'
      }
    })

    // Animate values section
    gsap.from('.values-section', {
      opacity: 0,
      y: 40,
      stagger: 0.2,
      duration: 0.8,
      scrollTrigger: {
        trigger: valuesRef.current,
        start: 'top 70%'
      }
    })

    // Animate team section
    gsap.from('.team-title', {
      opacity: 0,
      x: -50,
      duration: 0.8,
      scrollTrigger: {
        trigger: teamRef.current,
        start: 'top 70%'
      }
    })

    gsap.from('.team-member', {
      opacity: 0,
      y: 40,
      stagger: 0.05,
      duration: 0.6,
      scrollTrigger: {
        trigger: teamRef.current,
        start: 'top 60%'
      }
    })

    // Animate contact section
    gsap.from('.contact-section', {
      opacity: 0,
      y: 40,
      duration: 0.8,
      scrollTrigger: {
        trigger: contactSectionRef.current,
        start: 'top 70%'
      }
    })
  })


  return (
    <div className='parent'>
      <div id='page1' ref={page1Ref} className='py-1 '>
        <div ref={imageDivRef} className='absolute overflow-hidden lg:h-[20vw] h-[30vw] lg:rounded-3xl rounded-xl lg:w-[15vw] w-[25vw] lg:top-96 -top-80 lg:left-[30vw] left-[30vw] shadow-lg'>
          <img ref={imageRef} className='h-full object-cover w-full' src="https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg" alt="" />
        </div>
        <div className='relative font-[font2]'>
          <div className='lg:mt-[55vh] mt-[30vh]'>
            <h1 className='agence-title text-[20vw] text-center uppercase leading-[18vw]'>Soixan7e <br />
              Douze</h1>
          </div>
          <div className='agence-description lg:pl-[40%] lg:mt-20 mt-4 p-3'>
            <p className='lg:text-6xl text-xl leading-tight'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
          </div>
        </div>
      </div>
      <div id='page2' className="pt-24 lg:pt-40 px-6 lg:px-32">
        {/* Nos projets section */}
        <section className='my-12 lg:my-20'>
          <h2 className='font-[font2] lg:text-6xl text-3xl uppercase mb-4'>Nos projets_</h2>
          <p className='lg:text-xl text-lg leading-relaxed lg:w-2/3'>naissent dans l'humilité, grandissent dans la curiosité et vivent grâce à la créativité sous toutes ses formes.</p>
        </section>

        {/* Expertise section */}
        <section ref={expertiseRef} className='my-12 lg:my-20'>
          <h2 className='expertise-title font-[font2] lg:text-7xl text-4xl uppercase mb-6'>Expertise</h2>
          <div className='flex flex-wrap gap-4'>
            {expertise.map((ex, idx) => (
              <div key={idx} className='expertise-item px-4 py-2 border rounded-md text-lg lg:text-2xl hover:bg-black hover:text-white transition-all duration-300 cursor-pointer'>{ex}</div>
            ))}
          </div>
        </section>

        {/* Values / culture */}
        <section ref={valuesRef} className='my-12 lg:flex lg:gap-12'>
          <div className='values-section lg:w-1/2'>
            <h3 className='font-[font2] lg:text-6xl text-3xl uppercase mb-4'>Notre création_</h3>
            <p className='text-lg lg:text-xl leading-relaxed'>Notre création bouillonne dans un environnement où le talent a le goût d'exploser. Où on se sent libre d'être la meilleure version de soi‑même.</p>
          </div>
          <div className='values-section lg:w-1/2 mt-6 lg:mt-0'>
            <h3 className='font-[font2] lg:text-6xl text-3xl uppercase mb-4'>Notre culture_</h3>
            <p className='text-lg lg:text-xl leading-relaxed'>Notre culture c’est l’ouverture aux autres. Point. Tout l’équipage participe à bâtir une agence dont on est fiers.</p>
          </div>
        </section>

        {/* Team section */}
        <section ref={teamRef} className='my-12 lg:my-20'>
          <h2 className='team-title font-[font2] lg:text-7xl text-4xl uppercase mb-12'>Notre équipe</h2>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12'>
            {teamMembers.map((m, i) => (
              <div key={i} className='team-member flex flex-col group cursor-pointer'>
                <div className='w-full h-64 lg:h-80 overflow-hidden rounded-lg mb-4 relative'>
                  <img src={m.img} alt={m.name} className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500' />
                  <div className='absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300'></div>
                </div>
                <h3 className='font-bold text-base lg:text-lg mb-1 group-hover:translate-x-1 transition-transform duration-300'>{m.name}</h3>
                <p className='text-sm lg:text-base text-gray-600 group-hover:text-black transition-colors duration-300'>{m.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects & socials */}
        <section ref={contactSectionRef} className='contact-section my-16 lg:my-24 py-12 border-t border-gray-300'>
          <div className='lg:flex lg:justify-between lg:items-start gap-8'>
            <div className='lg:flex-1'>
              <a href='/projects' className='inline-block font-[font2] text-2xl lg:text-4xl uppercase border-b-2 border-black pb-2 hover:opacity-70 transition-opacity duration-300 group'>
                <span className='inline-block group-hover:translate-x-2 transition-transform duration-300'>Voir tous les projets</span>
              </a>
              <div className='mt-8 flex flex-col gap-3'>
                <a href='https://www.facebook.com/K72.ca/' target='_blank' rel='noreferrer' className='underline text-lg hover:opacity-70 transition-opacity duration-300 w-fit'>FACEBOOK</a>
                <a href='https://www.instagram.com/k72_creation/' target='_blank' rel='noreferrer' className='underline text-lg hover:opacity-70 transition-opacity duration-300 w-fit'>INSTAGRAM</a>
                <a href='https://www.linkedin.com/company/k72' target='_blank' rel='noreferrer' className='underline text-lg hover:opacity-70 transition-opacity duration-300 w-fit'>LINKEDIN</a>
                <a href='https://www.behance.net/agenceK72' target='_blank' rel='noreferrer' className='underline text-lg hover:opacity-70 transition-opacity duration-300 w-fit'>BEHANCE</a>
              </div>
            </div>
            <div className='mt-8 lg:mt-0'>
              <a href='/contact' className='inline-block px-6 py-3 border-2 border-black font-[font2] text-xl hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-105'>CONTACT</a>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}

export default Agence