import React, { useEffect, useState } from 'react'
import { Button, Card, CardBody, CardFooter, Container, Table } from 'reactstrap'
import { getLoginUserDetails, isLoggedin } from '../Auth'

const ViewUserProfile = ({ user, updateProfileClick }) => {

  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    if (isLoggedin()) {
      setCurrentUser(getLoginUserDetails())
    }
  }, [])

  if (!user) {
    return <h5 className="text-center">Loading user data...</h5>
  }

  const isOwner = currentUser && currentUser.id === user.id

  return (
    <Card className='mt-2 border-0 rounded-0 shadow-sm'>
      <CardBody>

        <h3 className='text-uppercase text-center'>User Information</h3>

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
              <td>{user.name}</td>
            </tr>
            <tr>
              <td><b>USER EMAIL</b></td>
              <td>{user.email}</td>
            </tr>
            <tr>
              <td><b>ABOUT</b></td>
              <td>{user.about}</td>
            </tr>
            <tr>
              <td><b>ROLE</b></td>
              <td>
                {user.roles?.map(role => (
                  <div key={role.id}>{role.name}</div>
                ))}
              </td>
            </tr>
          </tbody>
        </Table>

        {isOwner && (
          <CardFooter className='text-center'>
            <Button color='warning' onClick={updateProfileClick}>
              Update Profile
            </Button>
          </CardFooter>
        )}

      </CardBody>
    </Card>
  )
}

export default ViewUserProfile