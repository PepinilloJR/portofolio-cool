import { useContext, useEffect, useRef, useState } from 'react'
import { AboutMe } from '../components/aboutme'
import { ProjectDisplay } from '../components/projects'
import { Rufus } from '../rufus/rufus'
import './frontpage.css'
import { frontPageContext } from '../context/context'
import { Picture } from '../components/picture'
import { SkillSet } from '../components/skillset'
import { Terminal } from '../components/terminal'
import { IoTerminal } from "react-icons/io5";
import { FaServer } from "react-icons/fa";
import { RufusController } from '../rufus/rufusController'
import { useNavigate } from 'react-router'
export function FrontPage() {

    const [terminalOpen, setTerminalOpen] = useState(false)
    const [terminalBuffer, setTerminalBuffer] = useState([])

    let navigate = useNavigate();

    return <>
        <frontPageContext.Provider value={{
            terminalBuffer
        }}>
            <div className='titleContainer floor'>
                <RufusController></RufusController>
                <h1 id='Title File' title='title' className="title floor">Welcome to my portfolio!</h1>

                <h2 id='Subtitle File' title='subtitle' className="subtitle floor">Here you will find some of my projects and other stuff...</h2>


                <div className='container'>
                    <SkillSet></SkillSet>
                    <AboutMe></AboutMe>
                    <ProjectDisplay></ProjectDisplay>

                </div>

                <div onClick={() => {
                    setTerminalOpen(!terminalOpen)}
                } className={terminalOpen ? 'terminalButtonOn' : 'terminalButtonOff'}>
                    <IoTerminal className='terminalIcon'></IoTerminal>
                </div>

                <div onClick={() => {
                    navigate("/ftp")
                    }
                } className="fileServerButton">
                    <FaServer className='terminalIcon'></FaServer>
                </div>

                {terminalOpen ? <Terminal bufferOutputSetter={setTerminalBuffer}></Terminal> : <></> }
               
            </div>

        </frontPageContext.Provider>
    </>
}   