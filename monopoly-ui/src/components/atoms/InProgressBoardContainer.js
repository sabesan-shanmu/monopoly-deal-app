import React from 'react'
import styled from 'styled-components'
import {device} from '../../common/devices';



export const InProgressBoardContainer = styled.div`
    display:flex;
    flex-direction: column;
    align-items:center;
    justify-content:center;
    width: 100%;
    margin-top:170px;
    @media ${device.compact} {
        margin-top:0;
    }
`;

