import React from "react";
import Header from "./Header";
import Listings from "./Listings";
import Footer from "./Footer";
import '../styles/index.scss';
import Banner from "./Banner";

export default function Home() {
    return (
        <>
        <Header></Header>
        <Banner></Banner>
        <Listings></Listings>
        <Footer></Footer>
        </>
    )
}
