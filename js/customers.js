//Function that describe the customer
function describeCustomer(customer) {
    const address = customer.address ? (
        customer.address.city + (customer.address.district ? `, ${customer.address.district}` : "")
    ) : 'unknown';
    return `${customer.name} (${customer.tier}) - ${address}`
}

//Function that normalize the email
function normalizeEmail(email) {
    return email.trim().toLowerCase();
}

//Function to mask the email
function maskEmail(email) {
    let removed = email.slice(1, email.indexOf('@'))
    return email.slice(0,1) + '*'.repeat(removed.length) + email.slice(email.indexOf('@'))

}
console.log(maskEmail("aline@example.com"));
