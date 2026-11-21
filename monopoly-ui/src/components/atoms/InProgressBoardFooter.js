import React from 'react'
import styled from 'styled-components'
import {device} from '../../common/devices';
import modalBackgroundImg from "../../assets/img/backgrounds/modal-background.jpg";


export const InProgressBoardFooter = styled.footer`
    position: ${props => props.isFooterVisible ? "sticky" : "fixed"};
    bottom: 0;
    width:95%;
    padding: 5px;
    //background-image: url(${modalBackgroundImg});
    background:#422713;
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    border:5px solid black;
    border-radius:10px;
    flex-direction:column;
    display: inline-grid;
    @media ${device.compact} {
        width:100%;
        box-sizing:border-box;
        border-width:3px;
        border-radius:8px 8px 0 0;
        padding:4px 4px env(safe-area-inset-bottom, 0px);
    }
`;

