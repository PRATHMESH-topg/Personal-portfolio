import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { CertificateCards } from "./CertificateCards";

import Cer1 from "../assets/certificates/cer1.jpg"
import Cer2 from "../assets/certificates/Cer2.png"
import Cer3 from "../assets/certificates/Cer3.png"
import Cer4 from "../assets/certificates/Cer4.png"
import Cer5 from "../assets/certificates/Cer5.png"
import Cer6 from "../assets/certificates/Cer6.png"
import colorSharp2 from "../assets/img/color-sharp2.png";
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Certificate = () => {

  const projects = [
    {
      title: "Building LLM",
      description: "Building LLM using Prompt Engineering By NVIDIA",
      imgUrl: Cer1,
    },
    {
      title: "Oracle AI Associate",
      description: "Oracle Cloud Infrasture 2025 AI Associate Certificate",
      imgUrl: Cer2,
    },
    {
      title: "MongoDB Basic",
      description: "All Basic concepts of MongoDB(Introduction To MongoDB)",
      imgUrl: Cer3,
    },
    {
      title: "Deloitte Data Analytic",
      description: "Data Analytic Job Stimulation hands on work on Tableau",
      imgUrl: Cer4,
    },
    {
      title: "Tata GEN AI",
      description: "Gen AI Powered Job Stimulation ",
      imgUrl: Cer5,
    },
    {
      title: "Forage AWS",
      description: "AWS Solution Artitecture Job Stimulation",
      imgUrl: Cer6,
    },
  ];

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) =>
              <div className={isVisible ? "animate__animated animate__fadeIn": ""}>
                <h2>Certificates</h2>
                
                <Tab.Container id="projects-tabs" defaultActiveKey="first">
                  <Nav variant="pills" className="nav-pills mb-5 justify-content-center align-items-center" id="pills-tab">
                    <Nav.Item>
                      <Nav.Link eventKey="first">Certificates</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="second">Needs</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="third">Motivations</Nav.Link>
                    </Nav.Item>
                  </Nav>
                  <Tab.Content id="slideInUp" className={isVisible ? "animate__animated animate__slideInUp" : ""}>
                    <Tab.Pane eventKey="first">
                      <Row>
                        {
                          projects.map((project, index) => {
                            return (
                              <CertificateCards
                                key={index}
                                {...project}
                                />
                            )
                          })
                        }
                      </Row>
                    </Tab.Pane>
                    <Tab.Pane eventKey="second">
                      <p>1. Validation of Skills

Certificates act as proof that you have learned a particular skill or technology.

Example: A certificate in Python, AWS, or Machine Learning proves to employers that you know the subject.

2. Credibility and Recognition

They enhance your credibility in academics and professional fields.

Example: A recognized certification from Google, Microsoft, or Coursera adds weight to your resume.

3. Better Career Opportunities

Certifications can increase employability and sometimes qualify you for higher-paying jobs.

Employers often use certifications as a benchmark for shortlisting candidates.</p>
                    </Tab.Pane>
                    <Tab.Pane eventKey="third">
                      <p>Competitive Edge

In a crowded job market, certifications make your resume stand out.

Example: Two candidates may have the same degree, but certified one appears more competent.

Confidence & Credibility

Completing a certificate boosts confidence and adds credibility in front of recruiters or clients.

Keeping Up-to-Date

Certifications often cover current tools, technologies, and best practices, keeping you industry-relevant.</p>
                    </Tab.Pane>
                  </Tab.Content>
                </Tab.Container>
              </div>}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img className="background-image-right" src={colorSharp2}></img>
    </section>
  )
}
