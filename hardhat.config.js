// require("@nomiclabs/hardhat-waffle");
// require("@nomiclabs/hardhat-etherscan");
// require('@openzeppelin/hardhat-upgrades');
// // This is a sample Hardhat task. To learn how to create your own go to
// // https://hardhat.org/guides/create-task.html
// // task("accounts", "Prints the list of accounts", async (taskArgs, hre) => {
// //   const accounts = await hre.ethers.getSigners();

// //   for (const account of accounts) {
// //     console.log(account.address);
// //   }
// // });

// // You need to export an object to set up your config
// // Go to https://hardhat.org/config/ to leasrn more

// /**
//  * @type import('hardhat/config').HardhatUserConfig
//  */
// // module.exports = {
// //   solidity: "0.8.4",
// // };
// module.exports = {
//   defaultNetwork: "bsctestnet",
//   networks: {
//     hardhat: {
//     },

//     bsctestnet: {
//       url: "https://bsc-testnet.publicnode.com",
//       chainId : 97,
//       accounts: ["b4c1bc12582d6fc95259560df92de2a1e9510370247896e0d4aef780ae2c975d"]
//     },

//   },
//   solidity: {
//     version: "0.8.2",
//     settings: {
//       optimizer: {
//         enabled: true,
//         runs: 200
//       }
//     }
//   },
//   paths: {
//     sources: "./contracts",
//     tests: "./test",
//     cache: "./cache",
//     artifacts: "./artifacts"
//   },
//   mocha: {
//     timeout: 20000
//   }
// }

// // npx hardhat clean
// // npx hardhat compile
// // npx hardhat run scripts/deploy.js
// // npx hardhat run scripts/upgrade.js
// //e1253a8e3d81c42b2a33c0e98b901f9f706cfee683e248ff12ac1bfac9dd1b84

require("@nomiclabs/hardhat-ethers");
require("@nomicfoundation/hardhat-ethers");   // ← add this line
require("@nomicfoundation/hardhat-verify");
require("@openzeppelin/hardhat-upgrades");



module.exports = {
  defaultNetwork: "bscTestnet",

  networks: {
    hardhat: {},
    bscTestnet: {
      url: "https://bsc-testnet.infura.io/v3/8ae8bc0dbe0f4e9b87e4d41a588aa698",
      accounts: [`0x6688c60bdd354d09df03c6586b093c887617e207908e3f7ecf4b553b0d0f4730`],
      chainId: 97,
    },
  },

  solidity: {
    compilers: [
      {
        version: "0.8.24",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200
          }
        }
      },
      {
        version: "0.6.11",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200
          }
        }
      }
    ]
  },

 etherscan: {
  apiKey: "KKUJQ83XVEYQWNY68NIHFVRGK4FW4G8G38"   // ← single string, not object
},
};
// require("@nomicfoundation/hardhat-verify");
// module.exports = {
//   defaultNetwork: "bscTestnet",

//   networks: {
//     hardhat: {},
//     bscTestnet: {
//       url: "https://bsc-testnet.infura.io/v3/8ae8bc0dbe0f4e9b87e4d41a588aa698",
//       accounts: [`0x6688c60bdd354d09df03c6586b093c887617e207908e3f7ecf4b553b0d0f4730`],
//       chainId: 97,
//     },
//   },

//   solidity: {
//     version: "0.8.20",
//     settings: {
//       optimizer: { enabled: false, runs: 200 }
//     }
//   },

//   etherscan: {
//     apiKey: {
//       bscTestnet: "KKUJQ83XVEYQWNY68NIHFVRGK4FW4G8G38"
//     }
//   }
// };

// npx hardhat clean
// npx hardhat compile
// npx hardhat run scripts/deploy.js
// npx hardhat run scripts/upgrade.js