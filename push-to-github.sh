#!/bin/bash

# FloAutomate AI Sales Closer - GitHub Upload Script
# This script helps you push the project to your GitHub repository

echo "================================================"
echo "FloAutomate AI Sales Closer - GitHub Setup"
echo "================================================"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install git first."
    exit 1
fi

# Function to validate GitHub URL
validate_github_url() {
    if [[ $1 =~ ^https://github\.com/[a-zA-Z0-9_-]+/[a-zA-Z0-9_.-]+\.git$ ]] || 
       [[ $1 =~ ^git@github\.com:[a-zA-Z0-9_-]+/[a-zA-Z0-9_.-]+\.git$ ]]; then
        return 0
    else
        return 1
    fi
}

# Check if we're in the right directory
if [ ! -f "package.json" ] || [ ! -f "index.html" ]; then
    echo "❌ Please run this script from the floautomate-ai-closer directory"
    exit 1
fi

echo "📁 Current directory: $(pwd)"
echo ""

# Check if remote already exists
if git remote get-url origin &> /dev/null; then
    echo "⚠️  A remote repository is already configured:"
    git remote get-url origin
    echo ""
    read -p "Do you want to change it? (y/n): " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git remote remove origin
    else
        echo "Keeping existing remote. Pushing to repository..."
        git push -u origin main
        echo "✅ Successfully pushed to GitHub!"
        exit 0
    fi
fi

echo "📝 Please follow these steps:"
echo ""
echo "1. Create a new repository on GitHub:"
echo "   - Go to https://github.com/new"
echo "   - Repository name: floautomate-ai-closer"
echo "   - Description: AI-powered sales closer with voice capabilities"
echo "   - Keep it public or private (your choice)"
echo "   - DO NOT initialize with README, .gitignore, or license"
echo ""
echo "2. After creating the repository, GitHub will show you the repository URL"
echo ""

# Get repository URL from user
while true; do
    echo "Enter your GitHub repository URL:"
    echo "(Example: https://github.com/yourusername/floautomate-ai-closer.git)"
    read -r repo_url
    
    if validate_github_url "$repo_url"; then
        break
    else
        echo "❌ Invalid GitHub URL format. Please try again."
        echo ""
    fi
done

echo ""
echo "🔗 Adding remote repository..."
git remote add origin "$repo_url"

echo "📤 Pushing to GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "================================================"
    echo "✅ SUCCESS! Your project is now on GitHub!"
    echo "================================================"
    echo ""
    echo "🎉 Your repository is available at:"
    echo "   ${repo_url%.git}"
    echo ""
    echo "📋 Next steps:"
    echo "1. Visit your repository on GitHub"
    echo "2. Add your OpenAI API key as a secret (for GitHub Actions)"
    echo "3. Deploy to Vercel directly from GitHub"
    echo "4. Share the repository with your team"
    echo ""
    echo "🚀 To deploy on Vercel:"
    echo "   - Go to https://vercel.com/new"
    echo "   - Import your GitHub repository"
    echo "   - Deploy with one click!"
    echo ""
else
    echo ""
    echo "❌ Failed to push to GitHub"
    echo ""
    echo "Possible issues:"
    echo "1. Authentication: You may need to set up GitHub credentials"
    echo "   - Use personal access token for HTTPS"
    echo "   - Or set up SSH keys for git@github.com URLs"
    echo ""
    echo "2. Try using GitHub CLI:"
    echo "   gh auth login"
    echo "   gh repo create floautomate-ai-closer --public --source=."
    echo ""
    echo "3. Manual steps:"
    echo "   git remote add origin YOUR_REPO_URL"
    echo "   git push -u origin main"
    echo ""
fi