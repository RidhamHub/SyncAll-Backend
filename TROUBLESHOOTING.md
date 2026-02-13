# MongoDB Connection Troubleshooting

## Common MongoDB Connection Errors

### Error: `querySrv ENOTFOUND _mongodb._tcp.cluster.mongodb.net`

This error means the DNS lookup for your MongoDB cluster failed.

#### Causes:
1. **Incorrect connection string** - Using placeholder values
2. **Wrong cluster name** - Cluster name doesn't match your Atlas cluster
3. **Network issues** - DNS resolution problems
4. **Missing .env file** - Environment variables not loaded

#### Solutions:

##### 1. Verify Your Connection String Format

**❌ Wrong (with placeholders):**
```
mongodb+srv://username:password@cluster.mongodb.net/syncall
```

**✅ Correct format:**
```
mongodb+srv://myuser:mypassword@cluster0.abc123.mongodb.net/syncall?retryWrites=true&w=majority
```

##### 2. Get Your Correct Connection String from MongoDB Atlas

1. Log in to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Select **"Node.js"** and version **"4.1 or later"**
5. Copy the connection string
6. Replace `<password>` with your actual database password
7. Replace `<dbname>` with `syncall` (or your preferred database name)

**Example:**
```
Original: mongodb+srv://myuser:<password>@cluster0.abc123.mongodb.net/<dbname>?retryWrites=true&w=majority
Updated:  mongodb+srv://myuser:MySecurePassword123@cluster0.abc123.mongodb.net/syncall?retryWrites=true&w=majority
```

##### 3. Check Your .env File

Make sure your `.env` file in `syncall-server/` directory contains:

```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/syncall?retryWrites=true&w=majority
```

**Important:**
- No quotes around the connection string
- No spaces before or after the `=`
- Replace all placeholder values

##### 4. Verify Cluster Name

Your connection string should have your actual cluster name, not "cluster". 

**Check in MongoDB Atlas:**
- Go to your cluster
- The cluster name appears in the connection string
- Example: `cluster0.abc123` or `mycluster.xyz789`

##### 5. Network Access (IP Whitelist)

1. In MongoDB Atlas, go to **Network Access**
2. Click **"Add IP Address"**
3. For development, you can use:
   - `0.0.0.0/0` (allows all IPs - **only for development**)
   - Or add your specific IP address
4. Click **"Confirm"**

##### 6. Database User Credentials

1. In MongoDB Atlas, go to **Database Access**
2. Verify your database user exists
3. Check username and password are correct
4. Ensure user has read/write permissions

### Error: `Authentication failed`

**Causes:**
- Wrong username or password
- Special characters in password not URL-encoded

**Solutions:**
1. Verify credentials in MongoDB Atlas
2. If password has special characters, URL-encode them:
   - `@` → `%40`
   - `#` → `%23`
   - `$` → `%24`
   - `%` → `%25`
   - `&` → `%26`
   - `+` → `%2B`
   - `=` → `%3D`

### Error: `Server selection timed out`

**Causes:**
- IP not whitelisted
- Network connectivity issues
- Firewall blocking connection

**Solutions:**
1. Add your IP to MongoDB Atlas Network Access
2. Check firewall settings
3. Try from different network
4. Verify internet connection

### Error: `.env file not found`

**Solutions:**
1. Create `.env` file in `syncall-server/` directory
2. Copy from `env.example`:
   ```bash
   cp env.example .env
   ```
3. Make sure `.env` is in the same directory as `package.json`

### Testing Your Connection String

You can test your connection string directly:

```bash
# Install mongosh (MongoDB Shell)
npm install -g mongosh

# Test connection
mongosh "your_connection_string_here"
```

Or use a simple Node.js test:

```javascript
const mongoose = require('mongoose');
mongoose.connect('your_connection_string_here')
  .then(() => console.log('Connected!'))
  .catch(err => console.error('Error:', err));
```

## Step-by-Step MongoDB Atlas Setup

### 1. Create Account
- Go to https://www.mongodb.com/cloud/atlas
- Sign up for free account

### 2. Create Cluster
- Choose **"Build a Database"**
- Select **FREE (M0)** tier
- Choose cloud provider and region
- Click **"Create"**
- Wait 3-5 minutes for cluster to deploy

### 3. Create Database User
- Go to **Database Access**
- Click **"Add New Database User"**
- Choose **"Password"** authentication
- Enter username and password (save these!)
- Set privileges to **"Atlas Admin"** (for development)
- Click **"Add User"**

### 4. Configure Network Access
- Go to **Network Access**
- Click **"Add IP Address"**
- For development: Click **"Allow Access from Anywhere"** (0.0.0.0/0)
- Click **"Confirm"**

### 5. Get Connection String
- Go to **Clusters** → Click **"Connect"**
- Choose **"Connect your application"**
- Select **"Node.js"** driver
- Copy the connection string
- Replace `<password>` with your database user password
- Replace `<dbname>` with `syncall`

### 6. Add to .env File
```env
MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster0.xxxxx.mongodb.net/syncall?retryWrites=true&w=majority
```

## Quick Checklist

- [ ] MongoDB Atlas account created
- [ ] Cluster created and deployed
- [ ] Database user created with username/password
- [ ] IP address whitelisted (0.0.0.0/0 for dev)
- [ ] Connection string copied from Atlas
- [ ] `<password>` replaced with actual password
- [ ] `<dbname>` replaced with `syncall`
- [ ] `.env` file created in `syncall-server/`
- [ ] `MONGODB_URI` added to `.env`
- [ ] No quotes around connection string in `.env`
- [ ] Server restarted after .env changes

## Still Having Issues?

1. **Double-check connection string** - Copy fresh from Atlas
2. **Verify credentials** - Test with mongosh
3. **Check network** - Try different network/VPN
4. **Review Atlas logs** - Check for connection attempts
5. **Test with simple script** - Isolate the issue

## Example Working .env File

```env
PORT=5000
MONGODB_URI=mongodb+srv://myuser:MyPass123!@cluster0.abc123.mongodb.net/syncall?retryWrites=true&w=majority
JWT_SECRET=my_super_secret_jwt_key_12345
NODE_ENV=development
```

**Note:** This is just an example. Use your actual credentials!
