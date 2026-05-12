import React from 'react';
import './index.scss';
import { Success } from './components/Success';
import { Users } from './components/Users';


function App() {
  const [users, setUsers] = React.useState([
    {
      id: 1,
      email: "george.bluth@reqres.in",
      first_name: "George",
      last_name: "Bluth",
      avatar: "https://reqres.in/img/faces/1-image.jpg"
    },
    {
      id: 2,
      email: "janet.weaver@reqres.in",
      first_name: "Janet",
      last_name: "Weaver",
      avatar: "https://reqres.in/img/faces/2-image.jpg"
    },
    {
      id: 3,
      email: "john.doe@reqres.in",
      first_name: "John",
      last_name: "Doe",
      avatar: "https://reqres.in/img/faces/3-image.jpg"
    }
  ]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [searchValue, setSearchValue] = React.useState('');
  const [invites, setInvites] = React.useState([]);
  const [success, setSuccess] = React.useState(false);


  React.useEffect(() => {
    fetch('https://reqres.in/api/users')
    .then(res => {
      if (!res.ok) throw new Error('Error getting data');
      return res.json();
    }).then(json => {
      setUsers(json.data || []);
    }).catch(err => {
      console.warn(err);
    }).finally(() => {
      setIsLoading(false);
    });
  }, []);
  const onChangeSearchValue = (event) => {
    setSearchValue(event.target.value);
  }
  const onClickInvite = (id) => {
    if(invites.includes(id)){
      setInvites(prev => prev.filter(_id => _id !== id));
    } else {
      setInvites(prev => [...prev, id]);
    }
  }

  const onClickSendInvites = () => {
    setSuccess(true);
  }


  return (
    <div className="App">
      {
        success ? (
        <Success count={invites.length} />
      ) : (
      <Users onChangeSearchValue={onChangeSearchValue} 
          onClickInvite={onClickInvite} invites={invites} 
          searchValue={searchValue} 
          items={users} isLoading={isLoading} 
          setUsers={setUsers}
          onClickSendInvites={onClickSendInvites}
          />
        )
      }
    </div>
  );
} 

export default App;
