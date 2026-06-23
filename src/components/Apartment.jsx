import React from "react";
import '../styles/Apartment.scss';
import Dropdown from './Dropdown';
import LogementJson from '../logementsDATA/logements.json';
import { useParams } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import NotFound from "./NotFound";
import Carousel from "./Carousel";
import ListingInfo from "./ListingInfo";

export default function Apartment() {
    const { id } = useParams();
    const Data = LogementJson.find((element) => element.id === id)
    if (!Data) return <NotFound />

    return (

        <>
        <Header></Header>
        <Carousel pictures={Data.pictures}></Carousel>
        <ListingInfo></ListingInfo>
        <article className='LogementDropDownContainer'>
                <Dropdown title={"Description"} description={Data.description} />
                <Dropdown title={"Équipements"} description={
                    Data.equipments &&
                    Data.equipments.map((equipement, index) => {
                        return (
                            <ul className='equipements' key={equipement + index}>
                                <li>{equipement}</li>
                            </ul>
                        )
                    })
                } />
        </article>
        <Footer></Footer>
        </>
    )
}
