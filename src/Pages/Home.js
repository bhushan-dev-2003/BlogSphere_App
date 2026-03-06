import { Col, Container, Row } from "reactstrap";
import Base from "../Component/Base"
import NewFeed from "../Component/NewFeed";
import CategorySideMenu from "../Component/CategorySideMenu";

const Home=()=>{

    return(
           
           <Base>
      <Container className="mt-3">
        <Row>
          <Col md={2} className="pt-5">
            <CategorySideMenu />
          </Col>
          <Col md={10}>
            <NewFeed />
          </Col>
        </Row>
        </Container>
     </Base>
    )
}

export default Home;