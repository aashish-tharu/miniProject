import { useParams } from 'react-router-dom'

function Profile() {
    let { id } = useParams();
    return (<>
        <h1>userid: {id}</h1>
    </>)
}

export default Profile;