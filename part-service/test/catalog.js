//Require the dev-dependencies
let chai = require('chai');
let chaiHttp = require('chai-http');
let server = require('../server');
let should = chai.should();


chai.use(chaiHttp);

/*
  * Test the /GET route
  */
 describe('/api/catalog', () => {
    it('it should GET all the catalog entries', (done) => {
      chai.request(server)
          .get('/api/catalog')
          .end((err, res) => {
                res.should.have.status(200);
           //      res.body.should.be.a('array');
          //      res.body.length.should.be.eql(0);
            done();
          });
    });
    it('if I add an item I should get back success' , (done)=> {
        let newItem = {'name':'test1', "partId" : 'T1', 'group':"TEST"};
        chai.request(server)
            .post('/api/catalog')
            .set('content-type','application/x-www-form-urlencoded')
            .send( newItem)
            .end((err, res) => {
                 res.should.have.status(200);
                res.body.should.have.property('Status');
                res.body.Status.should.equal('OK');
                done();
            })
    });
    it('I should be able to find the previous item', (done) => {
        chai.request(server)
            .get('/api/catalog/T1')
            .end((err, res) => {
                res.should.have.status(200);
                res.body.should.have.property('partId');
                res.body.partId.should.equal('T1');
               done();
            })
    })
    it('I should get 400 if item not found', (done) => {
        chai.request(server)
            .get('/api/catalog/BOGUS')
            .end((err, res) => {
                res.should.have.status(400); 
               done();
            })
    })   
    it('Delete the previous item expects 200', (done) => {
        chai.request(server)
            .delete('/api/catalog/T1')
            .end((err, res) => {
                res.should.have.status(200); 
               done();
            })
       
    })
});

