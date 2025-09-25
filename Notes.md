# sudo rm -r .git

Remove-Item -Recurse -Force .git

# npm install

# workflow

# Generate migrations (should work now)

npm run migrate:generate

# Push migrations to database

npm run migrate:push if fails: run npm rebuild

## seeding

# Rebuild error

delete node_modules and npm install
