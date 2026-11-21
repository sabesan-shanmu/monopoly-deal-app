import React,{useContext} from 'react'
import styled from 'styled-components'
import {device} from '../../common/devices';
import { GameContext } from '../../context/GameContext'
import { PlayerBlock } from '../molecules/PlayerBlock'
import {getBlockProperty,getActiveGameBlocks} from '../../common/GameHelpers'
import {GameBlockEnum,GameStatusEnum} from '../../common/constants'
import { ConfettiHolder } from '../atoms/ConfettiHolder'

const StyledGameBoardArea = styled.div`
    display:grid;
    grid-template-columns:repeat(4,1fr);
    grid-template-rows:${(props)=>`repeat(${props.numberOfRows},1fr)`};
    @media ${device.compact} {
        width:100%;
        box-sizing:border-box;
        padding:0 4px;
        grid-template-columns:repeat(2,minmax(0,1fr));
        grid-template-rows:none;
        grid-auto-rows:auto;
    }
    @media ${device.tablet} {
        width:100%;
        box-sizing:border-box;
        padding:0 8px;
        grid-template-columns:repeat(2,minmax(0,1fr));
        grid-template-rows:none;
        grid-auto-rows:auto;
    }
`;



export const GameBoardArea = () => {

    const {gameState,gameDispatch} = useContext(GameContext);
    const players = gameState.game.players;


    const activeBlocks = getActiveGameBlocks(gameState.game.numberOfPlayers);
    




    return (
        <React.Fragment>
            {gameState.game.gameStatus == GameStatusEnum.Completed &&
                <ConfettiHolder/>
            }
            <StyledGameBoardArea numberOfRows={activeBlocks.numberOfRows}> 
                <PlayerBlock game={gameState.game} {...getBlockProperty(GameBlockEnum.TopFarLeft,players,activeBlocks)} />
                <PlayerBlock game={gameState.game} {...getBlockProperty(GameBlockEnum.TopLeft,players,activeBlocks)} />
                <PlayerBlock game={gameState.game} {...getBlockProperty(GameBlockEnum.TopRight,players,activeBlocks)} />
                <PlayerBlock game={gameState.game} {...getBlockProperty(GameBlockEnum.TopFarRight,players,activeBlocks)} />
                <PlayerBlock game={gameState.game} {...getBlockProperty(GameBlockEnum.MiddleFarLeft,players,activeBlocks)} />
                <PlayerBlock game={gameState.game} {...getBlockProperty(GameBlockEnum.MiddleLeft,players,activeBlocks)} />
                <PlayerBlock game={gameState.game} {...getBlockProperty(GameBlockEnum.MiddleRight,players,activeBlocks)} />
                <PlayerBlock game={gameState.game} {...getBlockProperty(GameBlockEnum.MiddleFarRight,players,activeBlocks)} />
                <PlayerBlock game={gameState.game} {...getBlockProperty(GameBlockEnum.BottomFarLeft,players,activeBlocks)} />
                <PlayerBlock game={gameState.game} {...getBlockProperty(GameBlockEnum.BottomLeft,players,activeBlocks)} />
                <PlayerBlock game={gameState.game} {...getBlockProperty(GameBlockEnum.BottomRight,players,activeBlocks)} />
                <PlayerBlock game={gameState.game} {...getBlockProperty(GameBlockEnum.BottomFarRight,players,activeBlocks)} />
            </StyledGameBoardArea>
        </React.Fragment>
    )
}
