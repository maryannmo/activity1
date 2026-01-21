function Personalinformation({firstname,lastname,middlename,birthdate,address}){
    return(
        <div>
        <h1>My Personal Information</h1>
        <h2>NAME</h2>
         <p>FIRSTNAME: {firstname}</p>
         <P>LASTNAME:{lastname}</P>
         <p>MIDDLENAME:{middlename}</p>
         <P>BIRTHDATE:{birthdate}</P>
         <p>ADDRESS:{address}</p>
         
        </div>
    );
}
export default Personalinformation;