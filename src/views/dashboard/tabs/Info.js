import React from 'react'
import { Card, CardBody, Row, Col, Badge } from 'reactstrap'
import { FileText, Target, HelpCircle, Eye, Award } from 'react-feather'
import Map from './info/Map'
import UserData from './info/UserData'

const Info = ({ profile }) => {
    

    return (
        <Row className='p-md-1 match-height'>
            <Col sm='5' className="user-data-column">
                <UserData profile={profile} />
            </Col>


            <Col sm='7'>
                <Map profile={profile} />
            </Col>
        </Row>
    )
}

export default Info