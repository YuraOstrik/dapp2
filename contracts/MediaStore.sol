// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract MediaStore {

    struct Media {
        address creator;
        string cid;
        string name;
        uint timestamp;
        bool isDeleted;
    }

    Media[] private arts;

    event NewArt(uint indexed id, address indexed creator);
    event ArtDeleted(uint indexed id);

    function new_art(string calldata cid, string calldata name) external {
        require(bytes(cid).length > 0, "CID required");
        require(bytes(name).length > 0, "Name required");

        arts.push(
            Media(
                msg.sender,
                cid,
                name,
                block.timestamp,
                false
            )
        );

        emit NewArt(arts.length - 1, msg.sender);
    }

    function delete_art(uint id) external {
        require(id < arts.length, "Invalid ID");
        require(arts[id].creator == msg.sender, "Not owner");
        require(!arts[id].isDeleted, "Already deleted");

        arts[id].isDeleted = true;
        emit ArtDeleted(id);
    }

    function get_arts() external view returns (Media[] memory) {
        return arts;
    }
}
