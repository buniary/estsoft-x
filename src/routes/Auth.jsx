import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useState } from 'react';
import { authService } from '../firebase.js';
import { createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword, GithubAuthProvider } from "firebase/auth";

const Auth = () => {
  const auth = authService;
  // const [email, setEmail] = useState('');
  // const [password, setPassword] = useState('');
  const [input, setInput] = useState({ email: '', password: '' });
  const [newAccount, setNewAccount] = useState(true); //회원가입,로그인 구분할 변수, 기본값은 회원가입 true
  const [error, setError] = useState(''); //에러문구

  const handleChange = (e) => {
    /*
    console.log(e.target.name);
    console.log(e.target.value);
    let name = e.target.name;
    let value = e.target.value
    const {name, value} = e.target;

    if(name === 'email'){
      setInput(value);
    }else{
      setInput(value)
    }
    */
    const { name, value } = e.target;
    setInput(prev => ({ ...prev, [name]: value }));

  }
  const handleSubmit = (e) => {
    e.preventDefault();
    if (newAccount) {
      //회원가입 진행
      console.log('회원가입 진행');
      createUserWithEmailAndPassword(auth, input.email, input.password)
        .then(() => {
          // Signed up 

        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          console.log(errorCode, errorMessage);
          setError(errorMessage);
        });
    } else {
      signInWithEmailAndPassword(auth, input.email, input.password)
        .then(() => {
          // Signed in 
          // const user = userCredential.user;
        })
        .catch((error) => {
          //const errorCode = error.code;
          const errorMessage = error.message;
          setError(errorMessage);
        });
    }
  }
  const toggleAccount = () => {
    setNewAccount(prev => !prev)
  }
  const onGoogleSignIn = () => {
    const provider = new GoogleAuthProvider();

    signInWithPopup(auth, provider)
      .then((result) => {
        const credential = GoogleAuthProvider.credentialFromResult(result);
        const token = credential.accessToken;
        const user = result.user;
        console.log(token, user);
      }).catch((error) => {
        // Handle Errors here.
        const errorCode = error.code;
        const errorMessage = error.message;
        // const email = error.customData.email;
        // const credential = GoogleAuthProvider.credentialFromError(error);
        console.log(errorCode);
        setError(errorMessage);
      });
  }

  const onGitHubSignIn = async () => {
    const provider = new GithubAuthProvider();
    signInWithPopup(auth, provider)

      .then((result) => {
        // This gives you a GitHub Access Token. You can use it to access the GitHub API.
        const credential = GithubAuthProvider.credentialFromResult(result);
        const token = credential.accessToken;

        // The signed-in user info.
        const user = result.user;
        // IdP data available using getAdditionalUserInfo(result)
        // ...
      }).catch((error) => {
        // Handle Errors here.
        const errorCode = error.code;
        const errorMessage = error.message;
        // The email of the user's account used.
        const email = error.customData.email;
        // The AuthCredential type that was used.
        const credential = GithubAuthProvider.credentialFromError(error);
        // ...
      });
  }

  return (
    <>
      <h2>{newAccount ? '회원가입' : '로그인'}</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="userEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control type="email" name="email" placeholder="name@example.com" onChange={handleChange} />
        </Form.Group>
        <Form.Group className="mb-3" controlId="userPW">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" name="password" placeholder="Password" onChange={handleChange} />
        </Form.Group>
        <Button type="submit" variant="primary">{newAccount ? '회원가입' : '로그인'}</Button>
        {error && <div>{error}</div>}
      </Form>
      <hr />
      <div className='d-flex gap-2'>
        <Button variant="info" onClick={onGoogleSignIn}>{newAccount ? 'Google 회원가입' : 'Google 로그인'}</Button>
        <Button variant="outline-info" onClick={onGitHubSignIn}>{newAccount ? 'GitHub 회원가입' : 'GitHub 로그인'}</Button>
      </div>
      <hr />
      <div className="text-center">
        <Button type="submit" variant="secondary" onClick={toggleAccount}>
          {newAccount ? '로그인으로 전환' : '회원가입으로 전환'}
        </Button>
      </div>
    </>
  )
}
export default Auth;