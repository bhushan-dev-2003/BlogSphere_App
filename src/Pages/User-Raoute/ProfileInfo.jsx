import React, { useEffect, useState } from 'react'
import { Card, CardBody, CardFooter, Col, Container, Input, Row, Table, Button } from 'reactstrap'
import { useParams } from 'react-router-dom'
import Base from '../../Component/Base'
import { getUser } from '../../Services/user-service'
import ViewUserProfile from '../../Component/ViewUserProfile'
import { updateUser } from '../../Services/user-service'

function ProfileInfo() {

  const { userId } = useParams()

  const [user, setUser] = useState(null)
  const [updateFlag, setUpdateFlag] = useState(false)

  //handle update 

  const handleUpdate = () => {

  updateUser(user, user.id)
    .then(updatedUser => {
      setUser(updatedUser)
      setUpdateFlag(false)
      alert("Profile updated successfully ✅")
    })
    .catch(error => {
      console.log(error)
      alert("Something went wrong ❌")
    })
}

  // end handle update 


  useEffect(() => {
    getUser(userId)
      .then(data => {
        console.log(data)
        setUser(data)
      })
      .catch(error => {
        console.log(error)
      })
  }, [userId])

  const showUpdateProfile = () => setUpdateFlag(true)
  const showViewProfile = () => setUpdateFlag(false)

  if (!user) {
    return (
      <Base>
        <h5 className="text-center mt-4">Loading user data...</h5>
      </Base>
    )
  }

  const updateUserProfile = () => (
    <Card className='mt-2 border-0 rounded-0 shadow-sm'>
      <CardBody>

        <h3 className='text-uppercase text-center'>Update Profile</h3>

        <Container className='text-center'>
          <img
            style={{ maxWidth: '200px', maxHeight: '200px' }}
            src={user.image || 'https://cdn.dribbble.com/users/6142/screenshots/5679189/media/1b96ad1f07feee81fa83c877a1e350ce.png'}
            alt="user profile"
            className='img-fluid rounded-circle'
          />
        </Container>

        <Table responsive bordered className='text-center mt-4'>
          <tbody>
            <tr>
              <td><b>LCWDBLOGS ID</b></td>
              <td>LCWD{user.id}</td>
            </tr>
            <tr>
              <td><b>USER NAME</b></td>
              <td>
                <Input
                  type='text'
                  value={user.name}
                  onChange={(e) => setUser({ ...user, name: e.target.value })}
                />
              </td>
            </tr>
            <tr>
              <td><b>USER EMAIL</b></td>
              <td>{user.email}</td>
            </tr>
            <tr>
              <td><b>ABOUT</b></td>
              <td>
                <Input
                  type='textarea'
                  value={user.about}
                  onChange={(e) => setUser({ ...user, about: e.target.value })}
                />
              </td>
            </tr>
          </tbody>
        </Table>

      </CardBody>

      <CardFooter className='text-center'>
        <Button color='secondary' onClick={showViewProfile} className='me-2'>
          Cancel
        </Button>
        <Button color='success' onClick={handleUpdate}>
          Save Changes
        </Button>
      </CardFooter>
    </Card>
  )

  return (
    <Base>
      <Row>
        <Col md={{ size: 6, offset: 3 }}>
          <Container>
            {updateFlag
              ? updateUserProfile()
              : <ViewUserProfile user={user} updateProfileClick={showUpdateProfile} />
            }
          </Container>
        </Col>
      </Row>
    </Base>
  )
}

export default ProfileInfo