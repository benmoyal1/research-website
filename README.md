# DATA-BANK-ISRAEL-WAR-APP
The back and the from of the data bank israel war project.

mkdir "C:\Users\benmo\Desktop\nova-1.2.8.2\dbdata"

docker run -d -p 27017:27017 --name mongodb -v C:\Users\benmo\Desktop\nova-1.2.8.2\dbdata:/data/db mongo:3.6.0

docker exec -it mongodb mongo

use admin
db.createUser({
  user: 'ester',
  pwd: '123',
  roles: [{ role: 'userAdminAnyDatabase', db: 'admin' }]
})

use admin
db.createUser({
  user: 'gold',
  pwd: 'PASSWORD1',
  roles: [
    { role: 'readWriteAnyDatabase', db: 'admin' },
    { role: 'userAdminAnyDatabase', db: 'admin' }
  ],
  customData: {
    fullname: 'GOLD STANDARD',
    email: ' ',
    expertise: NumberInt(0)
  }
})

use admin
db.createUser({
  user: 'system',
  pwd: 'PASSWORD2',
  roles: [
    { role: 'readWriteAnyDatabase', db: 'admin' },
    { role: 'userAdminAnyDatabase', db: 'admin' }
  ],
  customData: {
    fullname: 'SYSTEM',
    email: ' ',
    expertise: NumberInt(0)
  }
})


use admin
db.getUsers()

