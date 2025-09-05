node {
    def appDir = '/var/www/nextjs-app'

    stage('Clean Workspace') {
        echo 'Cleaning Jenkins Workspace'
        deleteDir()
    }

    stage('Clone Repo') {
        echo 'Cloning the repo'
        git(
            branch: 'main',
            url: 'https://github.com/shaikshaida630/CICD-Jenkins-AWS'
        )
    }

    stage('Deploy to EC2') {
        echo 'Deploying to EC2'

        sh """
            # Create the application directory with proper permissions
            sudo mkdir -p ${appDir}
            sudo chown -R jenkins:jenkins ${appDir}

            # Sync source code excluding .git and node_modules
            rsync -av --delete --exclude='.git' --exclude='node_modules' ./ ${appDir}

            # Change to app directory
            cd ${appDir}

            # Install dependencies and build the project
            npm install
            npm run build

            # Kill any process on port 3000 if running
            fuser -k 3000/tcp || true

            # Start the app
            nohup npm start &
        """
    }
}
