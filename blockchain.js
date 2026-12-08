
const crypto = require("crypto");


class Block {
  constructor(index, timestamp, data, previousHash = "") {
    this.index = index;               
    this.timestamp = timestamp;       
    this.data = data;                 
    this.previousHash = previousHash; 
    this.nonce = 0;                   
    this.hash = this.calculateHash();
  }

  
  calculateHash() {
    return crypto
      .createHash("sha256")
      .update(
        this.index +
        this.previousHash +
        this.timestamp +
        JSON.stringify(this.data) +
        this.nonce
      )
      .digest("hex");
  }

  
  mineBlock(difficulty) {
    const target = "0".repeat(difficulty);
    while (this.hash.substring(0, difficulty) !== target) {
      this.nonce++;
      this.hash = this.calculateHash();
    }
    console.log(`Block ${this.index} mined: ${this.hash}`);
  }
}


class Blockchain {
  constructor() {
    this.chain = [this.createGenesisBlock()]; 
    this.difficulty = 5;                       
  }

  
  createGenesisBlock() {
    return new Block(0, new Date().toISOString(), "Genesis Block", "0");
  }

  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  
  addBlock(data) {
    const newBlock = new Block(
      this.chain.length,
      new Date().toISOString(),
      data,
      this.getLatestBlock().hash
    );
    newBlock.mineBlock(this.difficulty);
    this.chain.push(newBlock);
  }

  
  isChainValid() {
    for (let i = 1; i < this.chain.length; i++) {
      const current = this.chain[i];
      const previous = this.chain[i - 1];

      if (current.hash !== current.calculateHash()) return false;

      if (current.previousHash !== previous.hash) return false;
    }
    return true;
  }
}

const myCoin = new Blockchain();

console.log("Mining block 1...");
myCoin.addBlock({ from: "Alice", to: "Bob", amount: 50 });

console.log("Mining block 2...");
myCoin.addBlock({ from: "Bob", to: "Charlie", amount: 20 });

console.log("Mining block 3...");
myCoin.addBlock({ from: "Charlie", to: "David", amount: 30 });

console.log("Mining block 4...");
myCoin.addBlock({ from: "David", to: "Eve", amount: 40 });

console.log("\nFull blockchain:");
console.log(JSON.stringify(myCoin.chain, null, 2));

console.log("\nIs the blockchain valid?", myCoin.isChainValid());

console.log("\nTampering with block 1...");
myCoin.chain[1].data = { from: "Alice", to: "Bob", amount: 5000 };

console.log("Is the blockchain valid?", myCoin.isChainValid());