//Require the dev-dependencies
let chai = require('chai');
let chaiHttp = require('chai-http');
let server = require('../server');
let should = chai.should();


chai.use(chaiHttp);

/*
  * Test the /GET route
  */
 describe('/machines', () => {
    it('it should GET all the machine entries', (done) => {
      chai.request(server)
          .get('/api/machines')
          .end((err, res) => {
                res.should.have.status(200);
           //      res.body.should.be.a('array');
          //      res.body.length.should.be.eql(0);
            done();
          });
    });
    it('if I add an item I should get back success' , (done)=> {
        const today = new Date();
        let newItem = {machineName:'test1', userId : 'User1', type:"BEAM", created: today};
        chai.request(server)
            .post('/api/machines')
            .set('content-type','application/json')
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
            .get('/api/machines/User1/test1')
            .end((err, res) => {
                res.should.have.status(200);
                res.body.should.have.property('userId');
                res.body.userId.should.equal('User1');
               done();
            })
    })
    it('I should get 400 if item not found', (done) => {
        chai.request(server)
            .get('/api/machines/BOGUS/BOGUS')
            .end((err, res) => {
                res.should.have.status(400); 
               done();
            })
    })   
    it('Delete the previous item expects 200', (done) => {
        chai.request(server)
            .delete('/api/machines/User1/test1')
            .end((err, res) => {
                res.should.have.status(200); 
               done();
            })
       
    })
    it('I should get success by adding 2 items for user dazaremba',(done) => {
        const today = new Date();
        let items = [ {machineName:'test12', userId : 'dazaremba', type:"BEAM", created: today}, {machineName:'test13', userId : 'dazaremba', type:"BEAM", created: today}]
        for (let item of items) {
            chai.request(server)
            .post('/api/machines')
            .set('content-type','application/json')
            .send( item)
            .end((err, res) => {
                 res.should.have.status(200);
                res.body.should.have.property('Status');
                res.body.Status.should.equal('OK');
                
            })
        }
        done();

    })
    it("I should be able to read the two items for dazaremba", (done) => {
        chai.request(server)
        .get('/api/machines/dazaremba')
        .end((err, res) => {
            res.should.have.status(200);
            res.body.should.have.property('Items');
            res.body.should.have.property('Count');
            res.body.Count.should.equal(2);
           done();
        })
    })
    it("I should be able to read the two names for dazaremba", (done) => {
        chai.request(server)
        .get('/api/machine/names/dazaremba')
        .end((err, res) => {
            res.should.have.status(200);
            res.body.should.have.property('Items');
            res.body.should.have.property('Count');
            res.body.Count.should.equal(2);
           done();
        })
    })    
});

