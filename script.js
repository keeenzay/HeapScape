console.log("JS file connected!")

// Each memory block should store
const memoryBlocks = [
    {
        id: 1,
        size: 100,
        isAllocated: false
    }
]

const processes = [
    {
        processId: "P1",
        processSize: 100,
        allocatedBlock: null,
    }
]

function firstFit() {

    // loop through each process
    for (let i = 0; i < processes.length; i++) {
        // for each process, loop through blocks in order
        for (let j = 0; j < memoryBlocks.length; j++) {
            // choose the first non allocated block that has enough space
            if (memoryBlocks[j].size >= processes[i].processSize && memoryBlocks[j].isAllocated == false) {
                // update that block
                memoryBlocks[j].isAllocated = true;
                processes[i].allocatedBlock = memoryBlocks[j].id;
                // move onto next
                break;
            }
        }

    }


}