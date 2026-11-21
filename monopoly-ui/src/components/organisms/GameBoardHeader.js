import React,{useContext} from 'react'
import {PlayerCharacter} from '../molecules/PlayerCharacter'
import {MonopolyDealButton} from '../atoms/MonopolyDealButton'
import {PlayerContext} from '../../context/PlayerContext'
import {sessionsApi} from "../../api/sessionsApi"
import {clearTokens} from "../../common/tokenStorage"
import styled from 'styled-components'
import {device} from '../../common/devices';
import {useHistory} from 'react-router-dom'
import {ResourceTypes} from '../../common/constants'
import { MonopolyDealLabel } from '../atoms/MonopolyDealLabel'
import { GameContext } from '../../context/GameContext'
import { MessageHeader } from '../atoms/MessageHeader'
import { GameMoveStateTracker } from '../molecules/GameMoveStateTracker'
import { GameMoveContext } from '../../context/GameMoveContext'
import modalBackgroundImg from "../../assets/img/backgrounds/modal-background.jpg";
import {TransactionTracker} from "../molecules/TransactionTracker"
import {GameStatusEnum,TransactionTrackerStatusEnum} from "../../common/constants"

const StyledGameHeader = styled.div`
    display:grid;
    grid-template-columns: 1fr 1fr 1fr;
    align-items: flex-start; 
    border: 5px solid black;
    &>button{
        justify-self: end;
    }
    &>div{
        text-align: center;
    }
    color:white;
    position:fixed;
    top:0;
    width:99%;
    z-index:999;
    //background-image: url(${modalBackgroundImg});
    background:#422713;
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    @media ${device.compact} {
        /* Sticky keeps it in the flow, so the board needs no top margin */
        position:sticky;
        width:auto;
        box-sizing:border-box;
        border-width:3px;
        grid-template-columns: minmax(0,1fr) auto;
        gap:4px;
        padding:4px;
        /* Your character already shows in your own board row; dropping it here keeps the
           sticky header short enough to leave room for the board on a phone */
        &>section{ display:none; }
        &>div{ grid-row:1; grid-column:1; min-width:0; }
        &>button{ grid-row:1; grid-column:2; align-self:start; font-size:1.1em; }
    }
    @media ${device.short} {
        /* landscape phones: too little height for a pinned header and a pinned hand */
        position:static;
    }
`

export const GameBoardHeader = () =>{

    const {playerState,playerDispatch} = useContext(PlayerContext);
    const {gameState,gameDispatch} = useContext(GameContext);
    const {gameMoveState,gameMoveDispatch} = useContext(GameMoveContext);
  
    const history = useHistory();
    const game = gameState.game;

    const gameTitleLabel = {
        text:`Game Name: ${game.name}`,
        type:"h2"
    };

    const logoutBtn = {
        onClick:()=>{
            // Log out locally even if the API call fails (e.g. no cookie session to clear)
            const logoutLocally = ()=>{
                clearTokens();
                playerDispatch({type:ResourceTypes.DeleteResource});
                history.push('/games-list');
            };
            sessionsApi.clear()
                .then(function(success){
                    console.log(success.data);
                    logoutLocally();
                })
                .catch(function(error){
                    console.log(error && error.response ? error.response.data : error);
                    logoutLocally();
                })
        },
        label:"Logout"
    }

    return (
        <React.Fragment>
        {playerState.player &&
            <StyledGameHeader>
                <PlayerCharacter
                    {...playerState.player} 
                />
                <div>
                    <MonopolyDealLabel
                            {...gameTitleLabel}

                    />
                    {game.gameStatus == GameStatusEnum.InProgress  && gameMoveState.gameMove &&
                        <React.Fragment>
                            <MessageHeader
                                {...gameMoveState.gameMove}
                            />
                            {gameMoveState.gameMove.currentPlayer.playerId == playerState.player.playerId  &&
                                <GameMoveStateTracker
                                    gameMove={gameMoveState.gameMove}
                                    game={game}
                                    player={playerState.player}
                                />
                            }
                            {/*only display the following when players are ready to transact*/}
                            {gameMoveState.gameMove.transactionTracker && gameMoveState.gameMove.transactionTracker.transactionTrackerStatus == TransactionTrackerStatusEnum.OthersAcknowledge  &&
                                <TransactionTracker
                                    gameMove={gameMoveState.gameMove}
                                    game={game}
                                    player={playerState.player}
                                />
                            }
             
                        </React.Fragment>
                    }
                    {game.gameStatus == GameStatusEnum.Completed && 
                        <div>
                            <MonopolyDealLabel type="h1" text={`Game Over! ${game.gameWinner.playerName} has won the game!!!`}  />
                        </div>
                    }
                </div>
             
                <MonopolyDealButton
                    {...logoutBtn}
                />
            </StyledGameHeader>
        }
        </React.Fragment>
    )
}


