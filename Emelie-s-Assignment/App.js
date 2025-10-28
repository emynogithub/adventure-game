'use strict'

const mockFetchUsers = () => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve([
                { id: 1, name: 'Alex Architect', company: { name: 'BuildCo' } },
                { id: 2, name: 'Jane Developer', company: { name: 'CodeStream' } }
            ]);
        }, 1000);
    });
};

async function processUsers() {
    console.log('Fetching users...');
    const users = await mockFetchUsers();

     return users.map((user) => {
        const{name,company} = user
        const {name: companyName} = company
        
        // Use DESTRUCTURING here to get `name` and `company`
        // from the `user` object.
        // Then, from the `company` object, get its `name` and RENAME it to `companyName`.
        
        // Return a new object: { name, companyName }
        return { name, companyName };
    });

    // return simplifiedUsers;
}

processUsers().then(result => {
    console.log('Processed Users:', result);
    // Expected: [ { name: 'Alex Architect', companyName: 'BuildCo' }, ... ]
});