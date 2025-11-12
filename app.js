// CONFIG - replace with your values
const IDENTITY_POOL_ID = 'eu-north-1:c75cf30f-dc3a-4e1e-9ff4-a5b9014326bf'; // e.g., us-east-1:xxxxxx-xxxx
const AWS_REGION = 'eu-north-1'; // e.g., us-east-1
const S3_BUCKET = 'my-cognito-demo-bucket1372598752'; // e.g., my-cognito-demo-bucket

AWS.config.region = AWS_REGION;

// Google Sign-in callback
function onGoogleSignIn(response) {
  const idToken = response.credential; // This is your Google ID token (JWT)
  document.getElementById('status').innerText = 'Signed in with Google!';
  console.log('Google ID Token:', idToken);

  // Exchange Google token for AWS temporary credentials
  AWS.config.credentials = new AWS.CognitoIdentityCredentials({
    IdentityPoolId: IDENTITY_POOL_ID,
    Logins: {
      'accounts.google.com': idToken
    }
  });

  AWS.config.credentials.get(function(err) {
    if (err) {
      console.error('Error getting Cognito credentials:', err);
      document.getElementById('status').innerText = 'Cognito login failed.';
      return;
    }
    document.getElementById('status').innerText = 'Got AWS temporary credentials!';
    console.log('Identity ID:', AWS.config.credentials.identityId);
  });
}

// List S3 objects after login
document.getElementById('listS3').addEventListener('click', () => {
  const s3 = new AWS.S3({ apiVersion: '2006-03-01' });
  s3.listObjectsV2({ Bucket: S3_BUCKET }, (err, data) => {
    if (err) {
      console.error('S3 error:', err);
      document.getElementById('output').innerText = 'S3 error:\n' + JSON.stringify(err, null, 2);
    } else {
      document.getElementById('output').innerText =
        'Objects in S3 bucket:\n' + JSON.stringify(data.Contents, null, 2);
    }
  });
});
