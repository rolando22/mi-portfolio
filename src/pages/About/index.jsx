import { useEffectElement } from '../../hooks/useEffectElement';

import './About.css';

export function About() {
    const { node } = useEffectElement({ styles: 'About-container effect' });

    return (
        <section className="About">
            <div ref={node} className="About-container">
                <h2>Sobre Mí</h2>
                <p>
                    Desarrollador Full Stack especializado en JavaScript y TypeScript, con más de 4 años de experiencia en el desarrollo
                    y mantenimiento de aplicaciones web. Trabajo en frontend y backend con tecnologías como React, Vue, Node.js y NestJS,
                    desde el análisis de requerimientos hasta la implementación de funcionalidades e integración de APIs. Mi experiencia
                    abarca sistemas de gestión, servicios financieros y plataformas de fidelización, con desarrollo de flujos de autenticación,
                    procesamiento de datos y generación de reportes.
                </p>
                <h3>Datos Personales</h3>
                <div className="fila">
                    <div className="Abount-col-left">
                        <ul>
                            <li>
                                <strong>Nombre y Apellido</strong>
                            </li>
                            <li>
                                <strong>Email</strong>
                            </li>
                            <li>
                                <strong>Localidad</strong>
                            </li>
                            <li>
                                <strong>País</strong>
                            </li>
                        </ul>
                    </div>
                    <div className="Abount-col-right">
                        <ul>
                            <li>
                                <p>Rolando Rafael Castañon Fernández</p>
                            </li>
                            <li>
                                <p>rolando2207@gmail.com</p>
                            </li>
                            <li>
                                <p>Jujuy</p>
                            </li>
                            <li>
                                <p>Argentina</p>
                            </li>
                        </ul>
                    </div>
                </div>
                <a 
                    href='https://rolando22.github.io/mi_cv/' 
                    target='_blank' 
                    rel='noreferrer'
                >
                    Currículum Vitae <i className="fa-solid fa-download"></i>
                    <span className="overlay"></span>
                </a>
            </div>
        </section>
    );
}
