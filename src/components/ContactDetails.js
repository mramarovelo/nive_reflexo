
import React from 'react';

import MapContainer from '../container/MapContainer';
import MapContainerCabinet from '../container/MapContainerCabinet';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { faAddressBook } from '@fortawesome/free-solid-svg-icons';






const ContactDetails = () => {
    return (
        <div>
        <br></br>
         <br></br>
         <br></br>
         <br></br>
         <br></br>
         <br></br>
         <br></br>
            <div className="container">

            </div>
            <div className="container">
            <div className="row align-items-center">
            <div className="col-lg-6">
<div className="hero_figure">

<img className="imgpage" src="assets/img/contact_1.jpg" alt=""/>

</div>
</div>

                <div className="col-lg-6">
                <div className="hero_content">
 
        <div className="mb-5">
            <span className="top-title">Toutes les séances sont sur rendez-vous</span>
            <br></br>
            <br></br>
           
            <span className="top-descript">Veuillez annuler 48h avant votre rendez-vous</span>
            <br></br>
            

            <ul className="horloge">
                <li><h1 className="top-list">Les Mercredis et Samedi de 9h00 à 19h00</h1></li>
               
            </ul>
            
         
            <br></br>
            <span className="top-descript">Pour me contacter:</span>
            <br></br>
            <p className="social-container">
            <a href="tel:+33622111569" ><FontAwesomeIcon icon={faPhone} size="2x" />+33 6 22 11 15 69</a>
            <br></br>
            <br></br>
            <a href="mailto:nive.ramarovelo.reflexologue@gmail.com"><FontAwesomeIcon icon={faEnvelope} size="2x" /> nive.ramarovelo.reflexologue@gmail.com</a>
            </p>
     
        </div>
       
        </div>
        </div>
        </div>
        </div>
        <br></br>
        <br></br>
        <div className="container">
        <div className="row text-center">
            <div className="col-lg-6 offset-lg-3">
                 <div className="about_header mb-5">
                <span className="top-title">Informations pratiques </span>     
                <p>Membre de la Fédération Française de Réflexologie</p>
              </div>
            </div>
        </div>
        </div>
        <div className="container">
<div className="row justify-content-between align-items-center">
             <div className="col-md-6 col-lg-5">
                    <h1 className="top-title">Le Cabinet de Réflexologie Plantaire</h1>
                    <FontAwesomeIcon icon={faAddressBook} size="2x" /> 54 Avenue Jean Moulin, 92390 Villeneuve-La-Garenne 
                    <p></p>
                    <img src="assets/img/img_cabinet.jpg" className="img-fluid" alt=""/>
              </div>
              <div className="col-lg-5 col-md-6">
                  <div className="container">
              <MapContainerCabinet />
              </div>
              </div>
          </div>
          </div>
          <br></br>

          <br></br>
          <br></br>
          <br></br>

<br></br>
<br></br>
          <div className="container">
<div className="row justify-content-between align-items-center">
             <div className="col-md-6 col-lg-5">
                    <h1 className="top-title">Consultation à domicile</h1>
                    <FontAwesomeIcon icon={faAddressBook} size="2x" /> 27 avenue du Ponant, 92390 Villeneuve-La-Garenne
                    <p></p>
                    <img src="assets/img/img_cabinet_1.jpg" className="img-fluid" alt=""/>
              </div>
              <div className="col-lg-5 col-md-6">
                  <div className="container">
              <MapContainer />
              </div>
    
 
            </div>
          </div>
          </div>
    
        </div>

    )

}

    export default ContactDetails ;