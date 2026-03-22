// We require the Hardhat Runtime Environment explicitly here. This is optional
// but useful for running the script in a standalone fashion through `node <script>`.
//
// When running the script with `npx hardhat run <script>` you'll find the Hardhat
// Runtime Environment's members available in the global scope.
const { ethers, upgrades } = require("hardhat");
//const hre = require("hardhat");

async function main() {
  // Hardhat always runs the compile task when running scripts with its command
  // line interface.
  //
  // If this script is run directly using `node` you may want to call compile
  // manually to make sure everything is compiled
  // await hre.run('compile');

  // We get the contract to deploy
  // const Vbit = await ethers.getContractFactory("Vbit")
  // const Add = await upgrades.upgradeProxy("0xD0105EAEDCcbe66dd420435C12765842Dd2dF5bf", Vbit, { initializer: "initialize" })
  // console.log("Contract Address", Add.address)

  const VbitRewards = await ethers.getContractFactory("VbitRewards")
  const Add2 = await upgrades.upgradeProxy("0x16d621dF811B99562292AD65F9AD664E8203724B", VbitRewards, { initializer: "initialize" })
  console.log("Contract Address", Add2.address)


}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
