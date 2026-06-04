import React from 'react'
import './index.css'
import Card from './components/Card'

const App = () => {

   const jobOpenings = [
  {
    brandLogo: "https://thumbs.dreamstime.com/b/google-logo-vector-format-white-background-illustration-407571048.jpg",
    name: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/960px-Microsoft_logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20210729021049",
    name: "Microsoft",
    datePosted: "2 weeks ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Bangalore, India",
  },
  {
    brandLogo: "https://pngimg.com/uploads/amazon/amazon_PNG27.png",
    name: "Amazon",
    datePosted: "10 days ago",
    post: "Backend Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$50/hr",
    location: "Hyderabad, India",
  },
  {
    brandLogo: "https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_960_720.png",
    name: "Meta",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$60/hr",
    location: "Pune, India",
  },
  {
    brandLogo: "https://thumbs.dreamstime.com/b/apple-company-logo-vector-printable-mobile-laptop-stickers-cups-mugs-182823911.jpg",
    name: "Apple",
    datePosted: "3 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Delhi, India",
  },
  {
    brandLogo: "https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/15844974/netflixlogo.0.0.1466448626.png?quality=90&strip=all&crop=1.2535702951444%2C0%2C97.492859409711%2C100&w=2400",
    name: "Netflix",
    datePosted: "4 days ago",
    post: "UI/UX Engineer",
    tag1: "Remote",
    tag2: "Mid Level",
    pay: "$75/hr",
    location: "Remote, India",
  },
  {
    brandLogo: "https://companieslogo.com/img/orig/ADBE-fb158b30.png?t=1740130206",
    name: "Adobe",
    datePosted: "6 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$68/hr",
    location: "Noida, India",
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/027/127/501/non_2x/uber-logo-uber-icon-transparent-free-png.png",
    name: "Uber",
    datePosted: "10 weeks ago",
    post: "DevOps Engineer",
    tag1: "Contract",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "Chennai, India",
  },
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2017/05/Color-NVIDIA-Logo.jpg",
    name: "NVIDIA",
    datePosted: "8 days ago",
    post: "AI Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$95/hr",
    location: "Bangalore, India",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtR3neyop9Cpm0RBJU4pRFAXIpYAk6qqf2OA&s",
    name: "Tesla",
    datePosted: "12 days ago",
    post: "Machine Learning Intern",
    tag1: "Internship",
    tag2: "Junior Level",
    pay: "$35/hr",
    location: "Mumbai, India",
  },
];


  return (
    <div className='parent'>
      {jobOpenings.map(function(elem,idx){

        return <div key={idx}>
        <Card name={elem.name} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} brandLogo={elem.brandLogo} location={elem.location} datePosted={elem.datePosted}/>
       </div>
      })}
         
     

    </div>
  )
}

export default App