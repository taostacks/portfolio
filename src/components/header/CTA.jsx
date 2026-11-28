import CV from '../../assets/doc/TAOFEEQ_ABIDEMI_OGUNSANYA.pdf'


const CTA = () => {
  return (
	<div className='cta'>
		<a href={CV} download target="_blank" className="btn" rel="noreferrer" >Download CV</a>
		<a href="#contact" className="btn btn-primary" >Meet Me</a>
	</div>
  )
}

export default CTA