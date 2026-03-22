// // // We require the Hardhat Runtime Environment explicitly here. This is optional
// // // but useful for running the script in a standalone fashion through `node <script>`.
// // //
// // // When running the script with `npx hardhat run <script>` you'll find the Hardhat
// // // Runtime Environment's members available in the global scope.
// // const { ethers, upgrades } = require("hardhat");
// // //const hre = require("hardhat");

// // async function main() {
// //   // Hardhat always runs the compile task when running scripts with its command
// //   // line interface.
// //   //
// //   // If this script is run directly using `node` you may want to call compile
// //   // manually to make sure everything is compiled
// //   // await hre.run('compile');

// //   // We get the contract to deploy

// //   // const Vbit = await ethers.getContractFactory("Vbit")
// //   // const Add = await upgrades.deployProxy(Vbit, ["0xacAA5EfB18b0c0A7dd42d3dac7bB6c3Ec6f9891A", "0xA44859B17D6cd6BA39Fc4768602F0C78a2168d87"], { initializer: "initialize" })
// //   // console.log("Contract Address", Add.address)

// //   const QuantumPrizeBooster = await ethers.getContractFactory("QuantumPrizeBooster")
// //   const Add1 = await upgrades.deployProxy(QuantumPrizeBooster, [
// //    ], { initializer: "initialize" })
// //   console.log("Contract Address", Add1.address)
// // }

// // // We recommend this pattern to be able to use async/await everywhere
// // // and properly handle errors.
// // main()
// //   .then(() => process.exit(0))
// //   .catch((error) => {
// //     console.error(error);
// //     process.exit(1);
// //   });


const hre = require("hardhat");

async function main() {
  const { ethers, upgrades } = hre;

  const HINXICO = await ethers.getContractFactory("HINXICO");

  const proxy = await upgrades.deployProxy(
    HINXICO,
    [
      "0xb4a4c2dE6C6F2F348c92eEDA30Db51F825D2f06D",
      "0x0B7599E57b75da34095dea4567E03F664c40ea8B",
      "200000000000000000",
      "0x2514895c72f50D8bd4B4F9b1110F0D6bD2c97526",
      "0xD0166e174346A61323435D01FCc82C38c4C49170"
    ],
    {
      initializer: "initialize"
    }
  );

  await proxy.deployed();

  console.log("✅ HINXICO Proxy deployed at:", proxy.address);
}

main().catch((error) => {
  console.error("❌ Deployment failed:", error);
  process.exit(1);
});
// const hre = require("hardhat");

// async function main() {
//   const { ethers } = hre;

//   const QuantumPrizeBooster = await ethers.getContractFactory("QuantumPrizeBooster");

//  const contract = await QuantumPrizeBooster.deploy(
//     "ipfs://bafybeifx46cewjhdvtnidejgrku3wcma5ycdg7rp4rwrtuwiaz7vtp5h64/"
// );

//   await contract.deployed();

//   console.log("✅ QuantumPrizeBooster deployed at:", contract.address);
// }

// main().catch((error) => {
//   console.error("❌ Deployment failed:", error);
//   process.exit(1);
// });